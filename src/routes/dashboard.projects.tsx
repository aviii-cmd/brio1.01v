import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Badge, Button, Card, PageHeader, Toggle, FormField, Input, Textarea, EmptyState } from "@/components/brio/ui";
import { Drawer } from "@/components/brio/Drawer";
import { MoreHorizontal, ExternalLink, Check, Plus, Folders, Trash2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
  useProjects,
  useCreateProject,
  useUpdateProject,
  useDeleteProject,
} from "@/hooks/useData";
import type { Project } from "@/types/database";
import { projectSchema, type ProjectFormValues } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/projects")({
  head: () => ({ meta: [{ title: "Projects — Brio" }] }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { user } = useAuth();
  const userId = user?.id ?? "";
  const { data: projects = [], isLoading } = useProjects(user?.id);
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const onAdd = () => {
    setEditing(null);
    setOpen(true);
  };
  const onEdit = (p: Project) => {
    setEditing(p);
    setOpen(true);
  };

  const toggleFeatured = (p: Project) => {
    updateProject.mutate({ id: p.id, updates: { featured: !p.featured }, userId });
  };

  const handleDelete = (id: string) => {
    deleteProject.mutate({ id, userId });
    setConfirmDelete(null);
  };

  const handleSave = async (values: ProjectFormValues) => {
    if (editing) {
      updateProject.mutate({ id: editing.id, updates: values, userId });
    } else {
      createProject.mutate({
        ...values,
        user_id: userId,
        date: values.date || String(new Date().getFullYear()),
        start_year: new Date().getFullYear(),
      });
    }
    setOpen(false);
  };

  if (isLoading) {
    return (
      <>
        <PageHeader title="Projects" action={<Button variant="primary" size="md" onClick={onAdd}><Plus className="h-4 w-4" />Add project</Button>} />
        <div className="grid gap-5 md:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="h-48 rounded-lg brio-skeleton" />
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Projects"
        action={
          <Button variant="primary" size="md" onClick={onAdd}>
            <Plus className="h-4 w-4" />Add project
          </Button>
        }
      />

      {projects.length === 0 ? (
        <Card className="border-dashed">
          <EmptyState
            icon={<Folders className="h-6 w-6" />}
            title="No projects yet"
            body="Projects are the core of your Brio profile. Each one tells a story: the problem you solved, what you built, and the impact you created."
            cta={
              <Button variant="primary" onClick={onAdd}>
                <Plus className="h-4 w-4" />Add your first project
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <Card key={p.id} hover className="bg-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[15px] font-medium text-[var(--ink)]">{p.title}</h3>
                    {p.featured && <Badge variant="featured">Featured</Badge>}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.02em] text-[var(--ink-3)]">
                    <span>{p.type}</span>
                    {p.date && <><span>·</span><span>{p.date}</span></>}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    aria-label="Delete project"
                    onClick={() => setConfirmDelete(p.id)}
                    className="text-[var(--ink-3)] hover:text-[var(--error)] p-1"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    aria-label="Edit project"
                    onClick={() => onEdit(p)}
                    className="text-[var(--ink-3)] hover:text-[var(--ink)] p-1"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  { l: "Problem", v: p.problem },
                  { l: "Action", v: p.action },
                  { l: "Result", v: p.result },
                ].map((r) => (
                  <div key={r.l} className="border-l-2 border-[var(--surface-3)] pl-3">
                    <div className="text-[11px] uppercase tracking-[0.04em] text-[var(--ink-3)]">{r.l}</div>
                    <div className="text-[13px] text-[var(--ink-2)]">{r.v}</div>
                  </div>
                ))}
              </div>

              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-[13px] text-[var(--ink-2)] hover:text-[var(--ink)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> View project
                </a>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.skills.map((s) => <Badge key={s} variant="skill">{s}</Badge>)}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--surface-3)] pt-3">
                <div className="text-[13px] text-[var(--ink-2)]">
                  {p.featured ? (
                    <span className="text-[var(--accent-warm)]">Featured ✓</span>
                  ) : (
                    "Mark as featured"
                  )}
                </div>
                <Toggle checked={!!p.featured} onChange={() => toggleFeatured(p)} />
              </div>
            </Card>
          ))}
        </div>
      )}

      <ProjectDrawer
        open={open}
        onClose={() => setOpen(false)}
        project={editing}
        onSave={handleSave}
      />

      {/* Delete confirmation */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-[2px] px-5">
          <div className="w-full max-w-[400px] rounded-lg bg-white p-8" style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.10)" }}>
            <h2 className="text-[18px] font-medium text-[var(--ink)]">Delete project?</h2>
            <p className="mt-2 text-[13px] text-[var(--ink-2)]">
              This action cannot be undone. The project will be permanently removed.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setConfirmDelete(null)}>Cancel</Button>
              <Button variant="destructive" onClick={() => handleDelete(confirmDelete)}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ProjectDrawer({
  open,
  onClose,
  project,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  project: Project | null;
  onSave: (values: ProjectFormValues) => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      type: "Personal Project",
      date: "",
      url: "",
      featured: false,
      problem: "",
      action: "",
      result: "",
      skills: [],
      role: "",
    },
  });

  const [skillInput, setSkillInput] = useState("");
  const skills = watch("skills") ?? [];
  const url = watch("url") ?? "";
  const [autosaveState, setAutosaveState] = useState<"idle" | "saving" | "saved">("idle");

  useEffect(() => {
    if (!open) return;
    if (project) {
      reset({
        title: project.title,
        type: project.type as ProjectFormValues["type"],
        date: project.date,
        url: project.url ?? "",
        featured: project.featured,
        problem: project.problem,
        action: project.action,
        result: project.result,
        skills: project.skills,
        role: project.role,
      });
    } else {
      reset({
        title: "",
        type: "Personal Project",
        date: "",
        url: "",
        featured: false,
        problem: "",
        action: "",
        result: "",
        skills: [],
        role: "",
      });
    }
    setSkillInput("");
    setAutosaveState("idle");
  }, [project, open, reset]);

  // Autosave indicator
  useEffect(() => {
    if (!open || !isDirty) return;
    setAutosaveState("saving");
    const t = setTimeout(() => setAutosaveState("saved"), 800);
    return () => clearTimeout(t);
  }, [watch("title"), watch("problem"), watch("action"), watch("result"), open, isDirty]);

  const addSkill = () => {
    const v = skillInput.trim();
    if (v && !skills.includes(v)) setValue("skills", [...skills, v]);
    setSkillInput("");
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={project ? "Edit project" : "New project"}
      footer={
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handleSubmit(onSave)}
        >
          {project ? "Save changes" : "Add project"}
        </Button>
      }
    >
      <div className="mb-4 flex items-center justify-end gap-1.5 text-[11px] text-[var(--ink-3)]">
        {autosaveState === "saving" ? "Saving…" : autosaveState === "saved" ? (
          <><Check className="h-3 w-3" /> Saved</>
        ) : null}
      </div>

      <SectionLabel>Basics</SectionLabel>
      <FormField label="Project title" required error={errors.title?.message}>
        <Input {...register("title")} error={!!errors.title} />
      </FormField>
      <FormField label="Project type">
        <select
          {...register("type")}
          className="h-9 w-full rounded-[4px] border border-[var(--surface-3)] bg-white px-3 text-[15px] text-[var(--ink)] outline-none focus:border-[var(--ink)]"
        >
          {["Course Project", "Personal Project", "Club", "Research", "Freelance", "Open Source", "Other"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Year">
        <Input
          {...register("date")}
          placeholder={String(new Date().getFullYear())}
        />
      </FormField>
      <FormField label="Project URL" error={errors.url?.message}>
        <div className="relative">
          <Input {...register("url")} placeholder="https://" error={!!errors.url} />
          {/^https?:\/\/.+/.test(url) && (
            <Check className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--success)]" />
          )}
        </div>
      </FormField>

      <SectionLabel>PAR narrative</SectionLabel>
      <FormField label="Problem" required error={errors.problem?.message}>
        <Textarea
          {...register("problem")}
          error={!!errors.problem}
          placeholder="What challenge or opportunity did this project address?"
        />
      </FormField>
      <FormField label="Action" required error={errors.action?.message}>
        <Textarea
          {...register("action")}
          error={!!errors.action}
          placeholder="What specific steps did you take?"
        />
      </FormField>
      <FormField label="Result" required error={errors.result?.message}>
        <Textarea
          {...register("result")}
          error={!!errors.result}
          placeholder="What was the measurable outcome?"
        />
      </FormField>
      <div className="mb-4 rounded-md bg-[var(--surface-2)] px-3 py-2 text-[11px] text-[var(--ink-3)]">
        Strong results include numbers: users, impact, time saved, score improvements.
      </div>

      <SectionLabel>Evidence & skills</SectionLabel>
      <FormField label="Skills linked" helper="Press Enter to add">
        <div className="space-y-2">
          <Input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); addSkill(); }
            }}
            placeholder="Type a skill and press Enter"
          />
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setValue("skills", skills.filter((x) => x !== s))}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--surface-3)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] text-[var(--ink-2)]"
              >
                {s} <span className="text-[var(--ink-3)]">×</span>
              </button>
            ))}
          </div>
        </div>
      </FormField>
      <FormField label="Your role">
        <Input {...register("role")} />
      </FormField>
    </Drawer>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 mt-6 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-3)]">
      {children}
    </div>
  );
}
