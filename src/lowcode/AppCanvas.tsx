import React from 'react';
import { useLowcodeStore } from './store';
import { componentMap } from './components/registry';
import type { ComponentSchema } from './types';

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableItem({
  node,
  selected,
}: {
  node: ComponentSchema;
  selected: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: node.id });
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    border: selected ? '2px solid #4c9aff' : undefined,
    padding: 12,
    minHeight: 48,
    cursor: 'grab',
    background: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };
  const Comp = componentMap[node.type];
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {Comp ? <Comp {...node.props} /> : null}
    </div>
  );
}

export const AppCanvas: React.FC = () => {
  const page = useLowcodeStore((s) => s.page);
  const selectedId = useLowcodeStore((s) => s.selectedId);
  const select = useLowcodeStore((s) => s.select);
  const moveComponent = useLowcodeStore((s) => s.moveComponent);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over) return;
    const oldIndex = page.components.findIndex(
      (c) => c.id === String(active.id)
    );
    const newIndex = page.components.findIndex((c) => c.id === String(over.id));
    if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
      moveComponent(String(active.id), newIndex);
    }
  };

  return (
    <div
      className="lowcode-canvas"
      style={{ padding: 12 }}
      onClick={() => select(undefined)}
    >
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <SortableContext
          items={page.components.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 12,
            }}
          >
            {page.components.map((c) => (
              <div
                key={c.id}
                style={{ display: 'flex' }}
                onPointerDownCapture={() => select(c.id)}
              >
                <SortableItem node={c} selected={selectedId === c.id} />
              </div>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default AppCanvas;
