export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type PartCategory =
  | 'TURBO'
  | 'EXHAUST'
  | 'SUSPENSION'
  | 'BRAKES'
  | 'WHEELS'
  | 'INTERCOOLER'
  | 'ECU_TUNE';

export interface Database {
  public: {
    Tables: {
      cars: {
        Row: {
          id: string;
          make: string;
          model: string;
          generation: string;
          year: number;
          base_power: number;
          image_url: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          make: string;
          model: string;
          generation: string;
          year: number;
          base_power: number;
          image_url: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          make?: string;
          model?: string;
          generation?: string;
          year?: number;
          base_power?: number;
          image_url?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      parts: {
        Row: {
          id: string;
          name: string;
          brand: string;
          category: PartCategory;
          price: number;
          hp_gain: number;
          weight_delta: number | null;
          image_url: string | null;
          affiliate_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          brand: string;
          category: PartCategory;
          price: number;
          hp_gain?: number;
          weight_delta?: number | null;
          image_url?: string | null;
          affiliate_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          brand?: string;
          category?: PartCategory;
          price?: number;
          hp_gain?: number;
          weight_delta?: number | null;
          image_url?: string | null;
          affiliate_url?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      part_compatibility: {
        Row: {
          id: string;
          car_id: string;
          part_id: string;
        };
        Insert: {
          id?: string;
          car_id: string;
          part_id: string;
        };
        Update: {
          id?: string;
          car_id?: string;
          part_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "part_compatibility_car_id_fkey";
            columns: ["car_id"];
            isOneToOne: false;
            referencedRelation: "cars";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "part_compatibility_part_id_fkey";
            columns: ["part_id"];
            isOneToOne: false;
            referencedRelation: "parts";
            referencedColumns: ["id"];
          },
        ];
      };
      builds: {
        Row: {
          id: string;
          name: string;
          builder_id: string;
          car_id: string;
          featured: boolean;
          cloned_from_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          builder_id: string;
          car_id: string;
          featured?: boolean;
          cloned_from_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          builder_id?: string;
          car_id?: string;
          featured?: boolean;
          cloned_from_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "builds_car_id_fkey";
            columns: ["car_id"];
            isOneToOne: false;
            referencedRelation: "cars";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "builds_cloned_from_id_fkey";
            columns: ["cloned_from_id"];
            isOneToOne: false;
            referencedRelation: "builds";
            referencedColumns: ["id"];
          },
        ];
      };
      build_parts: {
        Row: {
          id: string;
          build_id: string;
          part_id: string;
        };
        Insert: {
          id?: string;
          build_id: string;
          part_id: string;
        };
        Update: {
          id?: string;
          build_id?: string;
          part_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "build_parts_build_id_fkey";
            columns: ["build_id"];
            isOneToOne: false;
            referencedRelation: "builds";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "build_parts_part_id_fkey";
            columns: ["part_id"];
            isOneToOne: false;
            referencedRelation: "parts";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      part_category: PartCategory;
    };
    CompositeTypes: Record<string, never>;
  };
}
