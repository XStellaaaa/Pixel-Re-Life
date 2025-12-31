#!/usr/bin/env python3
"""
Pixel Re-Life - Map Generation Script
====================================

This script fetches real-world road data from OpenStreetMap (via Overpass API)
and converts it into tile-based grid coordinates for the game.

Author: Claude Code
Date: 2025-12-31
"""

import requests
import json
import math
import sys
import time
from typing import List, Tuple, Dict, Set, Any
from pathlib import Path


# ==================== Configuration ====================

# SUAT (Shenzhen University of Advanced Technology) Coordinates
CENTER_LAT = 22.799842
CENTER_LON = 113.968456

# Map Generation Settings
RADIUS = 3000  # meters (search radius around center) - 扩展到3km
TILE_SIZE = 10  # meters per tile (grid resolution)
MAP_SIZE = 300  # 300x300 tiles (output grid size) - 3km ÷ 10m = 300 tiles

# Conversion Constants (for small areas, Earth curvature is negligible)
# 1 degree latitude ≈ 111,000 meters
# 1 degree longitude ≈ 111,000 * cos(latitude) meters
DEG_TO_METER_LAT = 111000
DEG_TO_METER_LON = 111000 * math.cos(math.radians(CENTER_LAT))

# Output Files
OUTPUT_DIR = Path(__file__).parent.parent / 'src' / 'lib' / 'map'
OUTPUT_FILE = OUTPUT_DIR / 'initial_roadmap.json'
BACKUP_FILE = OUTPUT_DIR / 'initial_roadmap.backup.json'


# ==================== Algorithms ====================

def bresenham_line(x0: int, y0: int, x1: int, y1: int) -> List[Tuple[int, int]]:
    """
    Bresenham's Line Algorithm
    Converts a line between two grid points into tile coordinates.
    """
    points = []
    dx = abs(x1 - x0)
    dy = abs(y1 - y0)
    sx = 1 if x0 < x1 else -1
    sy = 1 if y0 < y1 else -1
    err = dx - dy

    while True:
        points.append((x0, y0))
        if x0 == x1 and y0 == y1:
            break
        e2 = 2 * err
        if e2 > -dy:
            err -= dy
            x0 += sx
        if e2 < dx:
            err += dx
            y0 += sy

    return points


def latlon_to_meters(lat: float, lon: float) -> Tuple[float, float]:
    """Convert latitude/longitude to meters relative to center point."""
    x_meters = (lon - CENTER_LON) * DEG_TO_METER_LON
    y_meters = (lat - CENTER_LAT) * DEG_TO_METER_LAT
    return x_meters, y_meters


def meters_to_grid(x_meters: float, y_meters: float) -> Tuple[int, int]:
    """Convert meter coordinates to grid coordinates."""
    offset = (MAP_SIZE * TILE_SIZE) / 2
    grid_x = math.floor((x_meters + offset) / TILE_SIZE)
    grid_y = math.floor((y_meters + offset) / TILE_SIZE)
    grid_y = MAP_SIZE - 1 - grid_y  # Flip Y for Canvas
    return grid_x, grid_y


def latlon_to_grid(lat: float, lon: float) -> Tuple[int, int]:
    """Direct conversion from lat/lon to grid coordinates."""
    x_meters, y_meters = latlon_to_meters(lat, lon)
    return meters_to_grid(x_meters, y_meters)


# ==================== API & Data Fetching ====================

def fetch_osm_data(lat: float, lon: float, radius: int, max_retries: int = 3) -> Dict[str, Any]:
    """Fetch road data from OpenStreetMap via Overpass API."""
    api_url = "http://overpass-api.de/api/interpreter"

    query = f"""
    [out:json][timeout:60];
    (
      way["highway"](around:{radius},{lat},{lon});
    );
    out body;
    >;
    out skel qt;
    """

    print(f"Fetching OSM data around ({lat}, {lon}) within {radius}m radius...")

    for attempt in range(max_retries):
        try:
            response = requests.get(
                api_url,
                params={'data': query},
                timeout=(10, 60)
            )
            response.raise_for_status()
            data = response.json()
            element_count = len(data.get('elements', []))
            print(f"Successfully fetched {element_count} OSM elements")
            return data

        except requests.exceptions.Timeout:
            print(f"Timeout on attempt {attempt + 1}/{max_retries}")
            if attempt < max_retries - 1:
                time.sleep(2 ** attempt)
            else:
                raise

        except requests.exceptions.HTTPError as e:
            print(f"HTTP Error: {e}")
            if attempt < max_retries - 1:
                time.sleep(2 ** attempt)
            else:
                raise

        except requests.exceptions.RequestException as e:
            print(f"Network Error: {e}")
            if attempt < max_retries - 1:
                time.sleep(2 ** attempt)
            else:
                raise

    raise Exception("Max retries exceeded")


def extract_nodes_and_ways(osm_data: Dict[str, Any]) -> Tuple[Dict[int, Tuple[float, float]], List[Dict[str, Any]]]:
    """Extract nodes and ways from raw OSM data."""
    elements = osm_data.get('elements', [])

    nodes = {}
    for element in elements:
        if element['type'] == 'node':
            node_id = element['id']
            lat = element['lat']
            lon = element['lon']
            nodes[node_id] = (lat, lon)

    ways = []
    for element in elements:
        if element['type'] == 'way':
            ways.append(element)

    print(f"Extracted {len(nodes)} nodes and {len(ways)} ways")
    return nodes, ways


# ==================== Map Generation ====================

def generate_roadmap(nodes: Dict[int, Tuple[float, float]], ways: List[Dict[str, Any]]) -> Set[Tuple[int, int]]:
    """Generate tile-based roadmap from OSM nodes and ways."""
    tiles = set()
    processed_ways = 0
    skipped_ways = 0

    print("Generating roadmap tiles...")

    for way in ways:
        node_refs = way.get('nodes', [])

        if len(node_refs) < 2:
            skipped_ways += 1
            continue

        # Convert nodes to grid coordinates
        grid_points = []
        for node_id in node_refs:
            if node_id not in nodes:
                continue
            lat, lon = nodes[node_id]
            grid_x, grid_y = latlon_to_grid(lat, lon)
            grid_points.append((grid_x, grid_y))

        if len(grid_points) < 2:
            skipped_ways += 1
            continue

        # Filter to map bounds
        grid_points = [
            (x, y) for x, y in grid_points
            if 0 <= x < MAP_SIZE and 0 <= y < MAP_SIZE
        ]

        if len(grid_points) < 2:
            skipped_ways += 1
            continue

        # Connect points with Bresenham
        for i in range(len(grid_points) - 1):
            x0, y0 = grid_points[i]
            x1, y1 = grid_points[i + 1]

            if x0 == x1 and y0 == y1:
                continue

            line_tiles = bresenham_line(x0, y0, x1, y1)
            tiles.update(line_tiles)

        processed_ways += 1

    print(f"Processed {processed_ways} ways, skipped {skipped_ways} ways")
    print(f"Generated {len(tiles)} unique road tiles")

    return tiles


def format_output_data(tiles: Set[Tuple[int, int]]) -> Dict[str, Any]:
    """Format tiles data for frontend consumption."""
    tile_list = []

    for x, y in sorted(tiles):
        tile_list.append({
            'x': x,
            'y': y,
            'type': 'road'
        })

    return {
        'center': {
            'lat': CENTER_LAT,
            'lon': CENTER_LON
        },
        'tile_size': TILE_SIZE,
        'map_size': MAP_SIZE,
        'total_tiles': len(tiles),
        'tiles': tile_list
    }


def save_to_file(data: Dict[str, Any], output_path: Path) -> None:
    """Save generated map data to JSON file."""
    output_path.parent.mkdir(parents=True, exist_ok=True)

    # Backup existing file
    if output_path.exists():
        backup_path = output_path.with_suffix('.backup.json')
        import shutil
        shutil.copy2(output_path, backup_path)
        print(f"Backed up existing file to {backup_path.name}")

    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    print(f"Saved roadmap to {output_path}")


def generate_typescript_file(data: Dict[str, Any], output_path: Path) -> None:
    """Generate TypeScript file with roadmap constants."""
    ts_content = """/**
 * Auto-generated initial roadmap data
 * Generated by: scripts/generate_map.py
 * Center: {0}, {1}
 * Total tiles: {2}
 */

import {{ TileType }} from '@/types';

export const INITIAL_ROADMAP: Array<{{
  x: number;
  y: number;
  type: TileType;
}}> = [
""".format(data['center']['lat'], data['center']['lon'], data['total_tiles'])

    for tile in data['tiles']:
        ts_content += f"  {{ x: {tile['x']}, y: {tile['y']}, type: TileType.ROAD }},\n"

    ts_content += "];\n\n"
    ts_content += """// Map metadata
export const MAP_METADATA = {
  center: { lat: """ + str(data['center']['lat']) + """, lon: """ + str(data['center']['lon']) + """ },
  tileSize: """ + str(data['tile_size']) + """,
  mapSize: """ + str(data['map_size']) + """,
  totalTiles: """ + str(data['total_tiles']) + """,
  generatedAt: new Date().toISOString()
};
"""

    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(ts_content)

    print(f"Generated TypeScript file: {output_path}")


# ==================== Main Pipeline ====================

def main():
    """Main execution pipeline."""
    print("=" * 60)
    print("Pixel Re-Life - Map Generation Script")
    print("=" * 60)
    print()

    try:
        # Step 1: Fetch OSM data
        osm_data = fetch_osm_data(CENTER_LAT, CENTER_LON, RADIUS)

        # Step 2: Extract nodes and ways
        nodes, ways = extract_nodes_and_ways(osm_data)

        if not nodes or not ways:
            print("WARNING: No road data found. Please check the coordinates and radius.")
            print(f"   Center: ({CENTER_LAT}, {CENTER_LON})")
            print(f"   Radius: {RADIUS}m")
            return

        # Step 3: Generate roadmap tiles
        tiles = generate_roadmap(nodes, ways)

        if not tiles:
            print("WARNING: No tiles generated. Please check the coordinates and radius.")
            return

        # Step 4: Format output data
        output_data = format_output_data(tiles)

        # Step 5: Save to files
        save_to_file(output_data, OUTPUT_FILE)

        # Generate TypeScript file
        ts_file = OUTPUT_DIR / 'initialRoadmap.ts'
        generate_typescript_file(output_data, ts_file)

        print()
        print("=" * 60)
        print("Map generation completed successfully!")
        print("=" * 60)
        print(f"Statistics:")
        print(f"   - Center: {CENTER_LAT}, {CENTER_LON}")
        print(f"   - Radius: {RADIUS}m")
        print(f"   - Tile size: {TILE_SIZE}m")
        print(f"   - Map size: {MAP_SIZE}x{MAP_SIZE}")
        print(f"   - Total road tiles: {len(tiles)}")
        print(f"   - Output: {OUTPUT_FILE}")
        print()

    except requests.exceptions.RequestException as e:
        print()
        print("=" * 60)
        print("ERROR: Failed to fetch OSM data")
        print("=" * 60)
        print(f"Details: {e}")
        print()
        print("Possible solutions:")
        print("1. Check your internet connection")
        print("2. Verify the Overpass API is accessible")
        print("3. Try increasing the timeout in the script")
        print("4. Check if the API rate limit has been exceeded")
        sys.exit(1)

    except Exception as e:
        print()
        print("=" * 60)
        print("ERROR: Map generation failed")
        print("=" * 60)
        print(f"Details: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == "__main__":
    main()
