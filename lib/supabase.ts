import { createClient } from "@supabase/supabase-js";

export interface Database {
  public: {
    Tables: {
      jobs: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          company: string;
          department: string;
          job_type: string;
          description: string;
          skills: string[];
          experience: number;
          education: string;
          weights: Record<string, number>;
          min_score: number;
          auto_email: boolean;
          status: string;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["jobs"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["jobs"]["Row"]>;
      };
      candidates: {
        Row: {
          id: string;
          job_id: string;
          name: string;
          email: string;
          score: number;
          experience: number;
          status: string;
          created_at: string;
          summary: string;
        };
        Insert: Partial<Database["public"]["Tables"]["candidates"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["candidates"]["Row"]>;
      };
    };
  };
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
