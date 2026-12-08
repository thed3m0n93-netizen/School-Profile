import React, { useState } from 'react';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import { moveItemByStep, reorderItemsById } from '../../utils/contentHelpers';

interface SortableListProps<T extends { id: string; order: number }> {
  items: T[];
  getItemLabel: (item: T) => string;
  onReorder: (nextItems: T[]) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
}

export function SortableList<T extends { id: string; order: number }>({
  items,
  getItemLabel,
  onReorder,
  renderItem,
}: SortableListProps<T>) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const sorted = [...items].sort((a, b) => a.order - b.order);

  const handleDrop = (targetId: string) => {
    if (draggingId && draggingId !== targetId) {
      onReorder(reorderItemsById(sorted, draggingId, targetId));
    }
    setDraggingId(null);
    setDragOverId(null);
  };

  return (
    <div className="space-y-2.5">
      {sorted.map((item, idx) => {
        const label = getItemLabel(item);
        const isDragging = draggingId === item.id;
        const isOver = dragOverId === item.id && draggingId !== item.id;

        return (
          <div
            key={item.id}
            draggable
            onDragStart={(e) => {
              setDraggingId(item.id);
              e.dataTransfer.effectAllowed = 'move';
              e.dataTransfer.setData('text/plain', item.id);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (dragOverId !== item.id) {
                setDragOverId(item.id);
              }
            }}
            onDragLeave={() => {
              if (dragOverId === item.id) {
                setDragOverId(null);
              }
            }}
            onDrop={(e) => {
              e.preventDefault();
              handleDrop(item.id);
            }}
            onDragEnd={() => {
              setDraggingId(null);
              setDragOverId(null);
            }}
            className={`flex items-center gap-3 p-3.5 bg-white border rounded-xl transition-colors ${
              isDragging
                ? 'opacity-50 border-slate-400'
                : isOver
                ? 'border-blue-600 ring-2 ring-blue-600/20 bg-blue-50/30'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div
              className="text-slate-400 cursor-grab active:cursor-grabbing shrink-0"
              title="Seret untuk mengubah urutan"
              aria-hidden="true"
            >
              <GripVertical className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">{renderItem(item, idx)}</div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={`Naikkan posisi ${label}`}
                disabled={idx === 0}
                onClick={() => onReorder(moveItemByStep(sorted, item.id, 'up'))}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={`Turunkan posisi ${label}`}
                disabled={idx === sorted.length - 1}
                onClick={() => onReorder(moveItemByStep(sorted, item.id, 'down'))}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
