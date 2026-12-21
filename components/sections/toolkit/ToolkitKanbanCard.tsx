"use client";

import { useMemo, useState } from "react";
import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { restrictToParentElement } from "@dnd-kit/modifiers";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Container,
  Layout,
  Network,
  RotateCcw,
  Server,
  Wrench,
} from "lucide-react";
import {
  SortableToolChip,
  ToolChipOverlay,
} from "@/components/sections/toolkit/SortableToolChip";
import type { ToolkitCategory, ToolkitHeaderTone } from "@/data/toolkit";
import { fadeUpItem, paperHover } from "@/lib/motion";
import { cn } from "@/lib/utils";

const HEADER_COLOR_CLASS: Record<ToolkitHeaderTone, string> = {
  blue: "bg-note-blue",
  yellow: "bg-note-yellow",
  mint: "bg-note-mint",
  cream: "bg-note-cream",
  chrome: "bg-bg-chrome-bar",
  pink: "bg-note-pink",
};

const CATEGORY_ICON_MAP: Record<string, typeof Layout> = {
  "frontend-mobile": Layout,
  "backend-api": Server,
  "ml-data-science": BrainCircuit,
  "devops-infra": Container,
  "networking-ipam": Network,
  "design-qa-workflow": Wrench,
};

export interface ToolkitKanbanCardProps {
  category: ToolkitCategory;
  cardIndex: number;
}

export function ToolkitKanbanCard({
  category,
  cardIndex,
}: ToolkitKanbanCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [items, setItems] = useState<string[]>(() => [...category.items]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 180, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const isModified = useMemo(
    () => items.some((item, idx) => item !== category.items[idx]),
    [items, category.items]
  );

  const announcements = useMemo<Announcements>(
    () => ({
      onDragStart({ active }) {
        return `Picked up ${String(active.id)} in ${category.title}. Use arrow keys to reorder.`;
      },
      onDragOver({ active, over }) {
        if (!over) return `${String(active.id)} is outside the drop area.`;
        return `${String(active.id)} moved over ${String(over.id)}.`;
      },
      onDragEnd({ active, over }) {
        if (!over) return `${String(active.id)} was dropped back in place.`;
        return `${String(active.id)} placed at ${String(over.id)} position in ${category.title}.`;
      },
      onDragCancel({ active }) {
        return `Reordering cancelled for ${String(active.id)}.`;
      },
    }),
    [category.title]
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over || active.id === over.id) return;

    setItems((current) => {
      const oldIndex = current.indexOf(String(active.id));
      const newIndex = current.indexOf(String(over.id));
      if (oldIndex === -1 || newIndex === -1) return current;
      return arrayMove(current, oldIndex, newIndex);
    });
  };

  const handleDragCancel = () => {
    setActiveId(null);
  };

  const handleReset = () => {
    setItems([...category.items]);
  };

  const Icon = CATEGORY_ICON_MAP[category.id] ?? Wrench;
  const cardNumber = String(cardIndex + 1).padStart(2, "0");
  const itemCount = String(items.length).padStart(2, "0");
  const countLabel = `${cardNumber} / ${itemCount}`;

  return (
    <motion.article
      variants={fadeUpItem}
      whileHover={activeId ? undefined : paperHover}
      className="flex h-full flex-col overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card will-change-transform"
    >
      {/* Pastel / Chrome Catalog Tab Header */}
      <div
        className={cn(
          "flex items-center justify-between gap-3 border-b-[1.5px] border-border-crisp px-5 py-3",
          HEADER_COLOR_CLASS[category.headerColor]
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <Icon
            size={16}
            strokeWidth={2}
            aria-hidden="true"
            className="shrink-0 text-ink-primary"
          />
          <h3 className="truncate font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary">
            {category.title}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              aria-label={`Reset ${category.title} chip order`}
              className="inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-[2px] border border-border-crisp bg-bg-surface-card px-2 font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-ink-primary transition-colors duration-150 hover:bg-folder-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
            >
              <RotateCcw size={10} strokeWidth={2.2} aria-hidden="true" />
              <span>RESET</span>
            </button>
          )}

          <span className="font-mono text-xs font-bold uppercase tracking-[0.06em] tabular-nums text-ink-primary">
            {countLabel}
          </span>
        </div>
      </div>

      {/* Intra-Card 2D Wrapped Sortable Kanban Chip Area */}
      <DndContext
        id={`toolkit-dnd-${category.id}`}
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToParentElement]}
        accessibility={{ announcements }}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <SortableContext items={items} strategy={rectSortingStrategy}>
          <ul
            aria-label={`${category.title} sortable tools`}
            className="flex flex-wrap gap-2 p-5"
          >
            {items.map((item) => (
              <SortableToolChip
                key={item}
                id={item}
                label={item}
                categoryTitle={category.title}
              />
            ))}
          </ul>
        </SortableContext>

        <DragOverlay
          dropAnimation={
            prefersReducedMotion
              ? null
              : {
                  duration: 180,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                }
          }
        >
          {activeId ? <ToolChipOverlay label={activeId} /> : null}
        </DragOverlay>
      </DndContext>
    </motion.article>
  );
}
