import { supabase } from "@/lib/supabase";
import type {
  Profile,
  ProfileUpdate,
  Project,
  ProjectInsert,
  ProjectUpdate,
  Experience,
  ExperienceInsert,
  ExperienceUpdate,
  Education,
  EducationInsert,
  EducationUpdate,
  Achievement,
  AchievementInsert,
  AchievementUpdate,
  Skill,
  SkillInsert,
  OnboardingDraft,
  OnboardingDraftUpdate,
} from "@/types/database";

// ============================================================
// PROFILE
// ============================================================
export const profileService = {
  async get(userId: string): Promise<Profile> {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();
    if (error) throw error;
    return data;
  },

  async update(userId: string, updates: ProfileUpdate): Promise<Profile> {
    const { data, error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async uploadAvatar(userId: string, file: File): Promise<string> {
    const ext = file.name.split(".").pop();
    const path = `${userId}/avatar.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(path, file, { upsert: true });
    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    // Update profile with avatar URL
    await profileService.update(userId, { avatar_url: data.publicUrl });
    return data.publicUrl;
  },

  async removeAvatar(userId: string): Promise<void> {
    const profile = await profileService.get(userId);
    if (profile.avatar_url) {
      const path = profile.avatar_url.split("/").slice(-2).join("/");
      await supabase.storage.from("avatars").remove([path]);
    }
    await profileService.update(userId, { avatar_url: null });
  },
};

// ============================================================
// PROJECTS
// ============================================================
export const projectService = {
  async list(userId: string): Promise<Project[]> {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },

  async create(project: ProjectInsert): Promise<Project> {
    const { data, error } = await supabase
      .from("projects")
      .insert(project)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: ProjectUpdate): Promise<Project> {
    const { data, error } = await supabase
      .from("projects")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) throw error;
  },

  async toggleFeatured(id: string, featured: boolean): Promise<Project> {
    return projectService.update(id, { featured });
  },
};

// ============================================================
// EXPERIENCE
// ============================================================
export const experienceService = {
  async list(userId: string): Promise<Experience[]> {
    const { data, error } = await supabase
      .from("experience")
      .select("*")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },

  async create(exp: ExperienceInsert): Promise<Experience> {
    const { data, error } = await supabase
      .from("experience")
      .insert(exp)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: ExperienceUpdate): Promise<Experience> {
    const { data, error } = await supabase
      .from("experience")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("experience").delete().eq("id", id);
    if (error) throw error;
  },
};

// ============================================================
// EDUCATION
// ============================================================
export const educationService = {
  async list(userId: string): Promise<Education[]> {
    const { data, error } = await supabase
      .from("education")
      .select("*")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },

  async create(edu: EducationInsert): Promise<Education> {
    const { data, error } = await supabase
      .from("education")
      .insert(edu)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: EducationUpdate): Promise<Education> {
    const { data, error } = await supabase
      .from("education")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("education").delete().eq("id", id);
    if (error) throw error;
  },
};

// ============================================================
// ACHIEVEMENTS
// ============================================================
export const achievementService = {
  async list(userId: string): Promise<Achievement[]> {
    const { data, error } = await supabase
      .from("achievements")
      .select("*")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true })
      .order("year", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },

  async create(achievement: AchievementInsert): Promise<Achievement> {
    const { data, error } = await supabase
      .from("achievements")
      .insert(achievement)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: AchievementUpdate): Promise<Achievement> {
    const { data, error } = await supabase
      .from("achievements")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("achievements").delete().eq("id", id);
    if (error) throw error;
  },
};

// ============================================================
// SKILLS
// ============================================================
export const skillService = {
  async list(userId: string): Promise<Skill[]> {
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", userId)
      .order("category")
      .order("sort_order");
    if (error) throw error;
    return data ?? [];
  },

  async upsert(userId: string, skill: Omit<SkillInsert, "user_id">): Promise<Skill> {
    const { data, error } = await supabase
      .from("skills")
      .upsert({ ...skill, user_id: userId }, { onConflict: "user_id,name" })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("skills").delete().eq("id", id);
    if (error) throw error;
  },

  // Sync skills from projects — called after project save
  async syncFromProjects(userId: string, projects: Project[]): Promise<void> {
    const skillMap = new Map<string, string[]>();
    for (const project of projects) {
      for (const skill of project.skills) {
        const trimmed = skill.trim();
        if (!trimmed) continue;
        const existing = skillMap.get(trimmed) ?? [];
        skillMap.set(trimmed, [...existing, project.title]);
      }
    }
    const upserts: SkillInsert[] = Array.from(skillMap.entries()).map(([name, linkedTo]) => ({
      user_id: userId,
      name,
      category: "Technical" as const,
      source: "project",
      linked_to: linkedTo,
    }));
    if (upserts.length > 0) {
      const { error } = await supabase
        .from("skills")
        .upsert(upserts, { onConflict: "user_id,name" });
      if (error) throw error;
    }
  },
};

// ============================================================
// ONBOARDING DRAFT
// ============================================================
export const onboardingService = {
  async getDraft(userId: string): Promise<OnboardingDraft | null> {
    const { data, error } = await supabase
      .from("onboarding_drafts")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) throw error;
    return data;
  },

  async saveDraft(userId: string, updates: OnboardingDraftUpdate): Promise<OnboardingDraft> {
    const { data, error } = await supabase
      .from("onboarding_drafts")
      .upsert({ user_id: userId, ...updates }, { onConflict: "user_id" })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async complete(
    userId: string,
    profileData: ProfileUpdate,
    firstProject?: object | null,
    firstExperience?: object | null,
  ): Promise<void> {
    // Update profile
    await profileService.update(userId, {
      ...profileData,
      onboarding_completed: true,
      onboarding_step: 3,
    });

    // Insert first project if provided
    if (firstProject && typeof firstProject === "object" && "title" in firstProject) {
      const p = firstProject as {
        title: string;
        problem: string;
        action: string;
        result: string;
      };
      if (p.title && p.problem && p.action && p.result) {
        await projectService.create({
          user_id: userId,
          title: p.title,
          problem: p.problem,
          action: p.action,
          result: p.result,
          type: "Personal Project",
          date: String(new Date().getFullYear()),
          start_year: new Date().getFullYear(),
        });
      }
    }

    // Insert first experience if provided
    if (firstExperience && typeof firstExperience === "object" && "org" in firstExperience) {
      const e = firstExperience as {
        org: string;
        role: string;
        start_date?: string;
        end_date?: string;
        bullets?: string;
      };
      if (e.org && e.role) {
        const bullets = e.bullets ? [e.bullets] : [];
        await experienceService.create({
          user_id: userId,
          org: e.org,
          role: e.role,
          start_date: e.start_date ?? "",
          end_date: e.end_date ?? "",
          bullets,
          type: "Internship",
        });
      }
    }
  },
};

// ============================================================
// PROFILE COMPLETION CALCULATOR
// ============================================================
export function calculateProfileCompletion(
  profile: Profile | null,
  counts: { projects: number; experience: number; education: number; achievements: number; skills: number },
): number {
  if (!profile) return 0;
  let score = 0;
  const max = 100;

  // Basic profile fields: 40 points
  if (profile.name) score += 8;
  if (profile.school) score += 8;
  if (profile.program) score += 6;
  if (profile.goal) score += 10;
  if (profile.location) score += 4;
  if (profile.avatar_url) score += 4;

  // Content sections: 60 points
  if (counts.projects >= 1) score += 12;
  if (counts.projects >= 2) score += 6;
  if (counts.experience >= 1) score += 12;
  if (counts.experience >= 2) score += 6;
  if (counts.education >= 1) score += 10;
  if (counts.achievements >= 1) score += 8;
  if (counts.skills >= 3) score += 6;

  return Math.min(Math.round(score), max);
}
