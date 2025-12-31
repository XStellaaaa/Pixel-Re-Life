import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database table interfaces
export interface Database {
  public: {
    Tables: {
      user_objects: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          name: string;
          position_x: number;
          position_y: number;
          grid_x: number;
          grid_y: number;
          visual_description: string;
          image_url: string;
          visit_count: number;
          created_at: string;
        };
        Insert: Omit<user_objects['Row'], 'id' | 'created_at'>;
        Update: Partial<user_objects['Insert']>;
      };
      memories: {
        Row: {
          id: string;
          object_id: string;
          user_id: string;
          content: string;
          created_at: string;
        };
        Insert: Omit<memories['Row'], 'id' | 'created_at'>;
        Update: Partial<memories['Insert']>;
      };
      routes: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          type: string;
          nodes: JSON;
          color: string | null;
          created_at: string;
        };
        Insert: Omit<routes['Row'], 'id' | 'created_at'>;
        Update: Partial<routes['Insert']>;
      };
      npcs: {
        Row: {
          id: string;
          object_id: string;
          name: string;
          description: string;
          avatar_url: string;
          personality_prompt: string;
          created_at: string;
        };
        Insert: Omit<npcs['Row'], 'id' | 'created_at'>;
        Update: Partial<npcs['Insert']>;
      };
    };
  };
}

// Type helpers
type user_objects = Database['public']['Tables']['user_objects'];
type memories = Database['public']['Tables']['memories'];
type routes = Database['public']['Tables']['routes'];
type npcs = Database['public']['Tables']['npcs'];

export type UserObject = user_objects['Row'];
export type Memory = memories['Row'];
export type Route = routes['Row'];
export type NPC = npcs['Row'];
