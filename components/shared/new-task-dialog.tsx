"use client";

import * as React from "react";
import { Plus, CalendarDays, FolderKanban, AlignLeft, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { projects } from "@/lib/data";

export function NewTaskDialog({
  trigger,
  open: controlledOpen,
  onOpenChange,
}: {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const { t } = usePreferences();
  const { toast } = useToast();
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [project, setProject] = React.useState(projects[0].name);
  const [priority, setPriority] = React.useState("medium");
  const [due, setDue] = React.useState("");

  const open = controlledOpen ?? internalOpen;
  const setOpen = React.useCallback(
    (v: boolean) => {
      setInternalOpen(v);
      onOpenChange?.(v);
    },
    [onOpenChange]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setOpen(false);
    setTitle("");
    setDue("");
    toast(t("toast.taskCreated"), "success");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <div className="mb-1 flex size-11 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow-primary">
            <Sparkles className="size-5 text-white" />
          </div>
          <DialogTitle>{t("tasks.newTask")}</DialogTitle>
          <DialogDescription>{t("tasks.descriptionPlaceholder")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary" htmlFor="task-title">
              {t("tasks.taskTitle")}
            </label>
            <Input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("tasks.taskTitlePlaceholder")}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-secondary" htmlFor="task-project">
                {t("tasks.project")}
              </label>
              <div className="relative">
                <FolderKanban className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
                <select
                  id="task-project"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="glass-input h-11 w-full appearance-none rounded-xl ps-10 pe-4 text-sm text-text-primary"
                >
                  {projects.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-secondary" htmlFor="task-priority">
                {t("tasks.priority")}
              </label>
              <div className="relative">
                <AlignLeft className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
                <select
                  id="task-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="glass-input h-11 w-full appearance-none rounded-xl ps-10 pe-4 text-sm text-text-primary"
                >
                  <option value="urgent">{t("priority.urgent")}</option>
                  <option value="high">{t("priority.high")}</option>
                  <option value="medium">{t("priority.medium")}</option>
                  <option value="low">{t("priority.low")}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary" htmlFor="task-due">
              {t("tasks.dueDate")}
            </label>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
              <input
                id="task-due"
                type="date"
                value={due}
                onChange={(e) => setDue(e.target.value)}
                placeholder={t("tasks.dueDatePlaceholder")}
                className="glass-input h-11 w-full rounded-xl ps-10 pe-4 text-sm text-text-primary"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary" htmlFor="task-desc">
              {t("tasks.description")}{" "}
              <span className="font-normal text-text-secondary/60">({t("common.optional")})</span>
            </label>
            <Textarea
              id="task-desc"
              placeholder={t("tasks.descriptionPlaceholder")}
            />
          </div>

          <DialogFooter className="pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button type="submit" disabled={!title.trim()}>
              <Plus className="size-4" />
              {t("tasks.create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
