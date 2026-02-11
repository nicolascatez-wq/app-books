export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type ActivityType =
  | "review"
  | "rating"
  | "follow"
  | "list_add"
  | "list_create";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          display_name: string | null;
          avatar_url: string | null;
          bio: string | null;
          favorite_genres: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          username: string;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          favorite_genres?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          bio?: string | null;
          favorite_genres?: string[];
          updated_at?: string;
        };
      };
      books: {
        Row: {
          id: string;
          google_book_id: string;
          title: string;
          subtitle: string | null;
          authors: string[];
          description: string | null;
          publisher: string | null;
          published_date: string | null;
          page_count: number | null;
          categories: string[];
          isbn_10: string | null;
          isbn_13: string | null;
          thumbnail_url: string | null;
          large_image_url: string | null;
          language: string | null;
          preview_link: string | null;
          avg_rating: number;
          ratings_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          google_book_id: string;
          title: string;
          subtitle?: string | null;
          authors?: string[];
          description?: string | null;
          publisher?: string | null;
          published_date?: string | null;
          page_count?: number | null;
          categories?: string[];
          isbn_10?: string | null;
          isbn_13?: string | null;
          thumbnail_url?: string | null;
          large_image_url?: string | null;
          language?: string | null;
          preview_link?: string | null;
          avg_rating?: number;
          ratings_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          google_book_id?: string;
          title?: string;
          subtitle?: string | null;
          authors?: string[];
          description?: string | null;
          publisher?: string | null;
          published_date?: string | null;
          page_count?: number | null;
          categories?: string[];
          isbn_10?: string | null;
          isbn_13?: string | null;
          thumbnail_url?: string | null;
          large_image_url?: string | null;
          language?: string | null;
          preview_link?: string | null;
          avg_rating?: number;
          ratings_count?: number;
          updated_at?: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          user_id: string;
          book_id: string;
          rating: number;
          content: string | null;
          contains_spoilers: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          book_id: string;
          rating: number;
          content?: string | null;
          contains_spoilers?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          rating?: number;
          content?: string | null;
          contains_spoilers?: boolean;
          updated_at?: string;
        };
      };
      follows: {
        Row: {
          id: string;
          follower_id: string;
          following_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          follower_id: string;
          following_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
        };
      };
      lists: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          is_system: boolean;
          is_public: boolean;
          is_ranked: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description?: string | null;
          is_system?: boolean;
          is_public?: boolean;
          is_ranked?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          description?: string | null;
          is_public?: boolean;
          is_ranked?: boolean;
          updated_at?: string;
        };
      };
      list_items: {
        Row: {
          id: string;
          list_id: string;
          book_id: string;
          position: number;
          notes: string | null;
          added_at: string;
        };
        Insert: {
          id?: string;
          list_id: string;
          book_id: string;
          position?: number;
          notes?: string | null;
          added_at?: string;
        };
        Update: {
          position?: number;
          notes?: string | null;
        };
      };
      activity_feed: {
        Row: {
          id: string;
          user_id: string;
          activity_type: ActivityType;
          book_id: string | null;
          target_user_id: string | null;
          review_id: string | null;
          list_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          activity_type: ActivityType;
          book_id?: string | null;
          target_user_id?: string | null;
          review_id?: string | null;
          list_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          metadata?: Json;
        };
      };
    };
    Enums: {
      activity_type: ActivityType;
    };
  };
}

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
