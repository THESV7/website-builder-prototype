import React from 'react';
import { useDraggable } from '@dnd-kit/core';

export function DraggableElement({ type, label, icon }) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: `sidebar-${type}`,
    data: { type },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="draggable-element"
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}