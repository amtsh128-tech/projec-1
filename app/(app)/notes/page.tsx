"use client";

import * as React from "react";
import {
  Plus,
  Search,
  Pin,
  Clock,
  StickyNote,
  Sparkles,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input, Textarea } from "@/components/ui/input";
import { notes as initialNotes, type Note } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function NotesPage() {
  const { t, formatShortDate, formatNumber } = usePreferences();
  const { toast } = useToast();
  const [notes, setNotes] = React.useState<Note[]>(initialNotes);
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [body, setBody] = React.useState("");

  const filtered = notes.filter((n) =>
    `${n.title} ${n.body} ${n.tag}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const pinned = filtered.filter((n) => n.pinned);
  const others = filtered.filter((n) => !n.pinned);

  const createNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newNote: Note = {
      id: `nt-${Date.now()}`,
      title: title.trim(),
      body: body.trim() || "…",
      updatedAt: new Date(),
      pinned: false,
      accent: "from-[#7866FF] to-[#54D6E8]",
      tag: "New",
    };
    setNotes((prev) => [newNote, ...prev]);
    setTitle("");
    setBody("");
    setOpen(false);
    toast(t("notes.noteCreated"), "success");
  };

  const togglePin = (id: string) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)));
  };

  const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div>
      <PageHeader
        title={t("notes.title")}
        subtitle={t("notes.subtitle")}
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus />
                {t("notes.newNote")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <div className="mb-1 flex size-11 items-center justify-center rounded-2xl bg-gradient-violet shadow-glow-primary">
                  <StickyNote className="size-5 text-white" />
                </div>
                <DialogTitle>{t("notes.newNote")}</DialogTitle>
              </DialogHeader>
              <form onSubmit={createNote} className="mt-3 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-text-secondary" htmlFor="note-title">
                    {t("notes.noteTitle")}
                  </label>
                  <Input
                    id="note-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={t("notes.noteTitle")}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-text-secondary" htmlFor="note-body">
                    {t("notes.noteContent")}
                  </label>
                  <Textarea
                    id="note-body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder={t("notes.noteContent")}
                    className="min-h-[140px]"
                  />
                </div>
                <DialogFooter>
                  <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                    {t("common.cancel")}
                  </Button>
                  <Button type="submit" disabled={!title.trim()}>
                    <Plus />
                    {t("notes.newNote")}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {/* Search */}
      <div className="glass-card mb-5 flex items-center gap-3 p-4 animate-slide-up">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-text-secondary" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("notes.searchPlaceholder")}
            className="glass-input h-10 w-full rounded-xl ps-10 pe-4 text-sm text-text-primary placeholder:text-text-secondary/70"
          />
        </div>
      </div>

      {/* Pinned */}
      {pinned.length > 0 && (
        <section className="mb-8">
          <div className="mb-3 flex items-center gap-2 px-1">
            <Pin className="size-4 text-primary" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">
              {t("notes.pinned")}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pinned.map((note, i) => (
              <NoteCard key={note.id} note={note} index={i} onTogglePin={togglePin} formatShortDate={formatShortDate} wordCount={wordCount} t={t} formatNumber={formatNumber} />
            ))}
          </div>
        </section>
      )}

      {/* All notes */}
      <section>
        <div className="mb-3 flex items-center gap-2 px-1">
          <Sparkles className="size-4 text-primary" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-secondary">
            {t("notes.others")}
          </h2>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card flex flex-col items-center gap-3 rounded-3xl border border-dashed border-glass-line py-16">
            <div className="flex size-16 items-center justify-center rounded-3xl bg-primary/10">
              <StickyNote className="size-7 text-primary" />
            </div>
            <p className="text-base font-semibold text-text-primary">{t("notes.empty")}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {others.map((note, i) => (
              <NoteCard key={note.id} note={note} index={i} onTogglePin={togglePin} formatShortDate={formatShortDate} wordCount={wordCount} t={t} formatNumber={formatNumber} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function NoteCard({
  note,
  index,
  onTogglePin,
  formatShortDate,
  wordCount,
  t,
  formatNumber,
}: {
  note: Note;
  index: number;
  onTogglePin: (id: string) => void;
  formatShortDate: (d: Date) => string;
  wordCount: (text: string) => number;
  t: (k: string) => string;
  formatNumber: (n: number) => string;
}) {
  return (
    <div
      className="glass-card glass-hover group relative flex flex-col overflow-hidden p-5 animate-slide-up"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms`, animationFillMode: "both" }}
    >
      {/* Accent stripe */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80",
          note.accent
        )}
      />

      <div className="flex items-start justify-between gap-2">
        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
          {note.tag}
        </span>
        <button
          onClick={() => onTogglePin(note.id)}
          className={cn(
            "rounded-lg p-1.5 transition-colors",
            note.pinned
              ? "bg-primary/12 text-primary"
              : "text-text-secondary/60 opacity-0 hover:bg-white/50 hover:text-primary dark:hover:bg-white/10 group-hover:opacity-100"
          )}
          aria-label="Pin"
        >
          <Pin className="size-3.5" fill={note.pinned ? "currentColor" : "none"} />
        </button>
      </div>

      <h3 className="mt-3 text-[15px] font-semibold leading-snug text-text-primary">
        {note.title}
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-text-secondary">
        {note.body}
      </p>

      <div className="mt-4 flex items-center gap-3 border-t border-glass-line pt-3 text-[11px] text-text-secondary/80">
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3.5" />
          {t("notes.updated")} {formatShortDate(note.updatedAt)}
        </span>
        <span className="ms-auto">
          {formatNumber(wordCount(note.body))} {t("notes.wordCount")}
        </span>
      </div>
    </div>
  );
}
