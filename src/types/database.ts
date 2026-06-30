export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export type AchievementLevel = "School" | "Regional" | "National" | "International";
export type SkillCategory = "Technical" | "Tools" | "Soft";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string;
          initials: string;
          email: string | null;
          school: string;
          program: string;
          graduation_year: string;
          location: string;
          goal: string;
          intent: string;
          avatar_url: string | null;
          onboarding_completed: boolean;
          onboarding_step: number;
          onboarding_intent: string | null;
          is_public: boolean;
          show_in_search: boolean;
          allow_resume_requests: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name?: string;
          email?: string | null;
          school?: string;
          program?: string;
          graduation_year?: string;
          location?: string;
          goal?: string;
          intent?: string;
          avatar_url?: string | null;
          onboarding_completed?: boolean;
          onboarding_step?: number;
          onboarding_intent?: string | null;
          is_public?: boolean;
          show_in_search?: boolean;
          allow_resume_requests?: boolean;
        };
        Update: {
          name?: string;
          email?: string | null;
          school?: string;
          program?: string;
          graduation_year?: string;
          location?: string;
          goal?: string;
          intent?: string;
          avatar_url?: string | null;
          onboarding_completed?: boolean;
          onboarding_step?: number;
          onboarding_intent?: string | null;
          is_public?: boolean;
          show_in_search?: boolean;
          allow_resume_requests?: boolean;
        };
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          type: string;
          date: string;
          start_year: number | null;
          url: string | null;
          featured: boolean;
          problem: string;
          action: string;
          result: string;
          skills: string[];
          role: string;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          type?: string;
          date?: string;
          start_year?: number | null;
          url?: string | null;
          featured?: boolean;
          problem?: string;
          action?: string;
          result?: string;
          skills?: string[];
          role?: string;
          sort_order?: number;
        };
        Update: {
          title?: string;
          type?: string;
          date?: string;
          start_year?: number | null;
          url?: string | null;
          featured?: boolean;
          problem?: string;
          action?: string;
          result?: string;
          skills?: string[];
          role?: string;
          sort_order?: number;
        };
      };
      experience: {
        Row: {
          id: string;
          user_id: string;
          org: string;
          role: string;
          type: string;
          start_date: string;
          end_date: string;
          is_current: boolean;
          location: string;
          bullets: string[];
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          org: string;
          role: string;
          type?: string;
          start_date?: string;
          end_date?: string;
          is_current?: boolean;
          location?: string;
          bullets?: string[];
          sort_order?: number;
        };
        Update: {
          org?: string;
          role?: string;
          type?: string;
          start_date?: string;
          end_date?: string;
          is_current?: boolean;
          location?: string;
          bullets?: string[];
          sort_order?: number;
        };
      };
      education: {
        Row: {
          id: string;
          user_id: string;
          institution: string;
          program: string;
          field: string;
          start_year: string;
          end_year: string;
          gpa: string | null;
          coursework: string[];
          is_current: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          institution: string;
          program: string;
          field?: string;
          start_year?: string;
          end_year?: string;
          gpa?: string | null;
          coursework?: string[];
          is_current?: boolean;
          sort_order?: number;
        };
        Update: {
          institution?: string;
          program?: string;
          field?: string;
          start_year?: string;
          end_year?: string;
          gpa?: string | null;
          coursework?: string[];
          is_current?: boolean;
          sort_order?: number;
        };
      };
      achievements: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          issuer: string;
          year: number;
          level: AchievementLevel;
          description: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          issuer: string;
          year: number;
          level?: AchievementLevel;
          description?: string | null;
          sort_order?: number;
        };
        Update: {
          name?: string;
          issuer?: string;
          year?: number;
          level?: AchievementLevel;
          description?: string | null;
          sort_order?: number;
        };
      };
      skills: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          category: SkillCategory;
          source: string;
          linked_to: string[];
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          category?: SkillCategory;
          source?: string;
          linked_to?: string[];
          sort_order?: number;
        };
        Update: {
          name?: string;
          category?: SkillCategory;
          source?: string;
          linked_to?: string[];
          sort_order?: number;
        };
      };
      onboarding_drafts: {
        Row: {
          id: string;
          user_id: string;
          step: number;
          intent: string | null;
          name: string | null;
          school: string | null;
          graduation_year: string | null;
          goal: string | null;
          first_project: Json | null;
          first_experience: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          step?: number;
          intent?: string | null;
          name?: string | null;
          school?: string | null;
          graduation_year?: string | null;
          goal?: string | null;
          first_project?: Json | null;
          first_experience?: Json | null;
        };
        Update: {
          step?: number;
          intent?: string | null;
          name?: string | null;
          school?: string | null;
          graduation_year?: string | null;
          goal?: string | null;
          first_project?: Json | null;
          first_experience?: Json | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      achievement_level: AchievementLevel;
      skill_category: SkillCategory;
    };
  };
}

// Convenience row types
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type ProfileUpdate = Database["public"]["Tables"]["profiles"]["Update"];
export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type ProjectInsert = Database["public"]["Tables"]["projects"]["Insert"];
export type ProjectUpdate = Database["public"]["Tables"]["projects"]["Update"];
export type Experience = Database["public"]["Tables"]["experience"]["Row"];
export type ExperienceInsert = Database["public"]["Tables"]["experience"]["Insert"];
export type ExperienceUpdate = Database["public"]["Tables"]["experience"]["Update"];
export type Education = Database["public"]["Tables"]["education"]["Row"];
export type EducationInsert = Database["public"]["Tables"]["education"]["Insert"];
export type EducationUpdate = Database["public"]["Tables"]["education"]["Update"];
export type Achievement = Database["public"]["Tables"]["achievements"]["Row"];
export type AchievementInsert = Database["public"]["Tables"]["achievements"]["Insert"];
export type AchievementUpdate = Database["public"]["Tables"]["achievements"]["Update"];
export type Skill = Database["public"]["Tables"]["skills"]["Row"];
export type SkillInsert = Database["public"]["Tables"]["skills"]["Insert"];
export type OnboardingDraft = Database["public"]["Tables"]["onboarding_drafts"]["Row"];
export type OnboardingDraftUpdate = Database["public"]["Tables"]["onboarding_drafts"]["Update"];
