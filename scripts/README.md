# Map Generation Scripts

This directory contains scripts for generating game map data from real-world sources.

## generate_map.py

Fetches road data from OpenStreetMap and converts it to tile-based grid coordinates for Pixel Re-Life.

### Prerequisites

```bash
pip install requests
```

Or install from requirements:
```bash
pip install -r requirements.txt
```

### Usage

**Basic usage:**
```bash
python scripts/generate_map.py
```

**With custom coordinates:**
Edit the script configuration section:
```python
CENTER_LAT = 22.799842  # SUAT latitude
CENTER_LON = 113.968456  # SUAT longitude
RADIUS = 1000            # Search radius in meters
TILE_SIZE = 10           # Meters per tile
MAP_SIZE = 100           # Grid size (100x100 tiles)
```

### Output Files

The script generates two files in `src/lib/map/`:

1. **initial_roadmap.json** - Raw JSON data for reference
2. **initialRoadmap.ts** - TypeScript constants for frontend

### How It Works

1. **Fetch**: Queries OpenStreetMap's Overpass API for highway data
2. **Transform**: Converts lat/lon → meters → grid coordinates
3. **Rasterize**: Uses Bresenham's algorithm to fill gaps between nodes
4. **Export**: Generates JSON and TypeScript files

### Data Pipeline

```
OpenStreetMap (Overpass API)
    ↓
Extract nodes & ways
    ↓
Lat/Lon → Meters → Grid
    ↓
Bresenham Line Algorithm
    ↓
Tile Set
    ↓
initial_roadmap.json + initialRoadmap.ts
```

### Example Output

```typescript
export const INITIAL_ROADMAP: Array<{
  x: number;
  y: number;
  type: TileType;
}> = [
  { x: 45, y: 50, type: TileType.ROAD },
  { x: 46, y: 50, type: TileType.ROAD },
  // ... more tiles
];
```

### Error Handling

The script includes robust error handling:
- **Network errors**: Automatic retry with exponential backoff (max 3 attempts)
- **Timeout**: Configurable timeout for API requests
- **No data**: Graceful handling when no roads are found
- **File backup**: Automatically backs up existing files before overwriting

### Troubleshooting

#### No roads found
- Check if coordinates are correct
- Increase `RADIUS` value
- Verify Overpass API is accessible: http://overpass-api.de

#### Network timeout
- Check internet connection
- Increase timeout values in `fetch_osm_data()`
- Try running at a different time (API might be rate-limited)

#### Wrong tile positions
- Verify `CENTER_LAT` and `CENTER_LON` are correct
- Check `DEG_TO_METER_*` constants for your latitude
- Adjust `TILE_SIZE` for different resolution

### Integration with Frontend

The generated TypeScript file is automatically imported by the frontend:

```typescript
import { INITIAL_ROADMAP } from '@/lib/map/initialRoadmap';

// Use in map rendering
INITIAL_ROADMAP.forEach(tile => {
  if (tile.type === TileType.ROAD) {
    drawRoadTile(tile.x, tile.y);
  }
});
```

### Advanced Usage

#### Filter by highway type
Edit the `extract_nodes_and_ways()` function to filter:

```python
ways = []
for element in elements:
    if element['type'] == 'way':
        tags = element.get('tags', {})
        highway_type = tags.get('highway')
        
        # Only include major roads
        if highway_type in ['primary', 'secondary', 'tertiary']:
            ways.append(element)
```

#### Generate multiple map sections
Create multiple configurations and run the script multiple times:

```bash
# Center 1
python -c "
CENTER_LAT, CENTER_LON = 22.79, 113.96
exec(open('scripts/generate_map.py').read())
"

# Center 2
python -c "
CENTER_LAT, CENTER_LON = 22.81, 113.97
exec(open('scripts/generate_map.py').read())
"
```

---

**Author:** Claude Code  
**Last Updated:** 2025-12-31
