export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type ApplicationStatus = "New" | "Under Review" | "Shortlisted" | "Selected" | "Rejected";
export type TrackSlug =
  | "web-development"
  | "ai-data-science"
  | "ai-automation-agents"
  | "ui-ux-design"
  | "digital-marketing-seo";
export type ProgramSlug = import("@/data/programs").Program["slug"];

type ApplicationRow = {
  id: string;
  application_id: string;
  full_name: string;
  email: string;
  whatsapp: string;
  country: string;
  city: string;
  age_range: string;
  education_level: string;
  selected_track: TrackSlug;
  experience_level: "beginner" | "basic" | "intermediate" | "advanced";
  skills_known: string;
  tools_used: string;
  previous_projects: string;
  current_knowledge: string;
  desired_outcome: string;
  learning_preference: "structured-training" | "guided-learning" | "practical-experience";
  guidance_need: "frequent" | "some" | "limited";
  expectations: string;
  hours_per_week: string;
  preferred_schedule: string;
  accepts_weekly_meet: true;
  accuracy_confirmed: true;
  manual_review_understood: true;
  recommended_program: ProgramSlug;
  reviewed_track: TrackSlug | null;
  reviewed_program: ProgramSlug | null;
  status: ApplicationStatus;
  created_at: string;
  updated_at: string;
};

type ApplicationInsert = Omit<ApplicationRow, "id" | "application_id" | "status" | "reviewed_track" | "reviewed_program" | "created_at" | "updated_at"> & {
  id?: string;
  application_id?: string;
  status?: ApplicationStatus;
  reviewed_track?: TrackSlug | null;
  reviewed_program?: ProgramSlug | null;
  created_at?: string;
  updated_at?: string;
};

export type Database = {
  __InternalSupabase: { PostgrestVersion: "14.1" };
  public: {
    Tables: {
      applications: {
        Row: ApplicationRow;
        Insert: ApplicationInsert;
        Update: Partial<ApplicationInsert>;
        Relationships: [];
      };
      admin_roles: {
        Row: {
          user_id: string;
          role: "owner" | "admin";
          created_at: string;
        };
        Insert: {
          user_id: string;
          role: "owner" | "admin";
          created_at?: string;
        };
        Update: never;
        Relationships: [];
      };
      application_admin_notes: {
        Row: {
          id: string;
          application_id: string;
          author_id: string;
          body: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          application_id: string;
          author_id: string;
          body: string;
          created_at?: string;
        };
        Update: never;
        Relationships: [];
      };
      application_status_history: {
        Row: {
          id: string;
          application_id: string;
          previous_status: ApplicationStatus;
          new_status: ApplicationStatus;
          changed_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          application_id: string;
          previous_status: ApplicationStatus;
          new_status: ApplicationStatus;
          changed_by: string;
          created_at?: string;
        };
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      admin_update_application_status: {
        Args: {
          p_application_id: string;
          p_new_status: ApplicationStatus;
          p_actor_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      application_status: ApplicationStatus;
      application_track: TrackSlug;
      application_program: ProgramSlug;
    };
    CompositeTypes: Record<string, never>;
  };
};
