"use client";

import * as React from "react";
import {
  Plus,
  MoreHorizontal,
  MessageSquare,
  Paperclip,
  GripVertical,
  CalendarClock,
  Info,
} from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/shared/page-header";
import { NewTaskDialog } from "@/components/shared/new-task-dialog";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { PriorityBadge } from "@/components/shared/badges";
import { kanbanColumns, type KanbanCard } from "@/lib/data";
import { cn } from "@/lib/utils";

type ColumnsState = {
  id: string;
  titleKey: string;
  cards: KanbanCard[];
}[];

const columnAccents: Record<string, string> = {
  "col-todo": "#5B9CFF",
  "col-progress": "#7866FF",
  "col-review": "#FFB259",
  "col-done": "#3ECF8E",
};

export default function KanbanPage() {
  const { t, formatShortDate } = usePreferences();
  const { toast } = useToast();
  const [columns, setColumns] = React.useState<ColumnsState>(kanbanColumns);
  const [dragCard, setDragCard] = React.useState<{ cardId: string; fromCol: string } | null>(null);
  const [dragOverCol, setDragOverCol] = React.useState<string | null>(null);

  const moveCard = (cardId: string, fromCol: string, toCol: string) => {
    if (fromCol === toCol) return;
    setColumns((prev) => {
      const next = prev.map((col) => ({ ...col, cards: [...col.cards] }));
      const source = next.find((c) => c.id === fromCol);
      const target = next.find((c) => c.id === toCol);
      if (!source || !target) return prev;
      const idx = source.cards.findIndex((c) => c.id === cardId);
      if (idx === -1) return prev;
      const [card] = source.cards.splice(idx, 1);
      target.cards.push(card);
      return next;
    });
    const targetCol = columns.find((c) => c.id === toCol);
    if (targetCol) {
      toast(`${t("kanban.moved")} ${t(targetCol.titleKey)}`, "info");
    }
  };

  return (
    <div>
      <PageHeader
        title={t("kanban.title")}
        subtitle={t("kanban.subtitle")}
        actions={
          <NewTaskDialog
            trigger={
              <Button>
                <Plus />
                {t("kanban.addCard")}
              </Button>
            }
          />
        }
      />

      <div className="glass-subtle mb-5 flex items-center gap-2.5 rounded-2xl px-4 py-3 animate-slide-up">
        <Info className="size-4 shrink-0 text-primary" />
        <p className="text-xs font-medium text-text-secondary">{t("kanban.dragHint")}</p>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-6 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {columns.map((column, colIdx) => {
          const accent = columnAccents[column.id] ?? "#7866FF";
          return (
            <div
              key={column.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverCol(column.id);
              }}
              onDragLeave={() => setDragOverCol((cur) => (cur === column.id ? null : cur))}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverCol(null);
                if (dragCard) {
                  moveCard(dragCard.cardId, dragCard.fromCol, column.id);
                  setDragCard(null);
                }
              }}
              className={cn(
                "glass-card flex min-w-[280px] flex-col rounded-3xl p-4 transition-glass animate-slide-up lg:min-w-0",
                dragOverCol === column.id && "border-primary/50 bg-primary/[0.06] scale-[1.01]",
                `stagger-${colIdx + 1}`
              )}
            >
              {/* Column header */}
              <div className="flex items-center gap-2.5 px-1 pb-3">
                <span
                  className="size-2.5 rounded-full glow-dot"
                  style={{ background: accent }}
                />
                <h3 className="text-sm font-bold text-text-primary">{t(column.titleKey)}</h3>
                <span className="glass-subtle rounded-full px-2 py-0.5 text-[10px] font-bold text-text-secondary tabular-nums">
                  {column.cards.length}
                </span>
                <button
                  className="ms-auto rounded-lg p-1 text-text-secondary transition-colors hover:bg-white/50 hover:text-text-primary dark:hover:bg-white/10"
                  aria-label={t("common.moreActions")}
                >
                  <MoreHorizontal className="size-4" />
                </button>
              </div>

              {/* Cards */}
              <div className="flex-1 space-y-3">
                {column.cards.map((card) => (
                  <div
                    key={card.id}
                    draggable
                    onDragStart={() => setDragCard({ cardId: card.id, fromCol: column.id })}
                    onDragEnd={() => {
                      setDragCard(null);
                      setDragOverCol(null);
                    }}
                    className={cn(
                      "glass-subtle group cursor-grab rounded-2xl p-4 transition-glass hover:border-primary/30 hover:shadow-glass active:cursor-grabbing",
                      dragCard?.cardId === card.id && "opacity-50 scale-[0.98]"
                    )}
                  >
                    <div className="flex items-start gap-2">
                      <GripVertical className="mt-0.5 size-4 shrink-0 text-text-secondary/40 opacity-0 transition-opacity group-hover:opacity-100" />
                      <p className="flex-1 text-sm font-semibold leading-snug text-text-primary">
                        {card.title}
                      </p>
                    </div>

                    <p className="mt-2 ps-6 text-xs text-text-secondary">{card.project}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 ps-6">
                      <PriorityBadge priority={card.priority} />
                      <span className="inline-flex items-center gap-1 text-[11px] text-text-secondary/80">
                        <CalendarClock className="size-3.5" />
                        {formatShortDate(card.dueDate)}
                      </span>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between ps-6">
                      <Avatar
                        initials={card.assignee.initials}
                        gradient={card.assignee.gradient}
                        size="xs"
                        title={card.assignee.name}
                      />
                      <div className="flex items-center gap-2.5 text-text-secondary/80">
                        {card.comments > 0 && (
                          <span className="inline-flex items-center gap-1 text-[11px]">
                            <MessageSquare className="size-3.5" />
                            {card.comments}
                          </span>
                        )}
                        {card.attachments > 0 && (
                          <span className="inline-flex items-center gap-1 text-[11px]">
                            <Paperclip className="size-3.5" />
                            {card.attachments}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Empty state */}
                {column.cards.length === 0 && (
                  <div className="flex h-24 items-center justify-center rounded-2xl border border-dashed border-glass-line">
                    <p className="text-xs text-text-secondary/70">—</p>
                  </div>
                )}

                {/* Add card button */}
                <NewTaskDialog
                  trigger={
                    <button className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-glass-line py-2.5 text-xs font-semibold text-text-secondary transition-colors hover:border-primary/40 hover:text-primary">
                      <Plus className="size-3.5" />
                      {t("kanban.addCard")}
                    </button>
                  }
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
