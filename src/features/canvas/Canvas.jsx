import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableElementWrapper } from "./SortableElementWrapper";
import { ElementRenderer } from "./ElementRenderer";

export function Canvas({
  elements,
  selectedElementId,
  onSelectElement,
  previewMode,
}) {
  const { setNodeRef } = useDroppable({
    id: "canvas",
  });

  return (
    <div ref={setNodeRef} className={`canvas ${previewMode}`}>
      <SortableContext
        items={elements.map((el) => el.id)}
        strategy={verticalListSortingStrategy}
      >
        {elements.length > 0 ? (
          elements.map((element) => (
            <SortableElementWrapper
              key={element.id}
              element={element}
              isSelected={selectedElementId === element.id}
              onClick={() => onSelectElement(element.id)}
            >
              <ElementRenderer element={element} />
            </SortableElementWrapper>
          ))
        ) : (
          <div
            style={{ textAlign: "center", color: "#888", marginTop: "50px" }}
          >
            Drag elements from the left sidebar and drop them here.
          </div>
        )}
      </SortableContext>
    </div>
  );
}
