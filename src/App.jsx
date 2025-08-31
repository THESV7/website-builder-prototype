import React, { useState, useCallback } from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { v4 as uuidv4 } from 'uuid';
import { createNewElement } from './utils/elements';

import { ElementSidebar } from './features/sidebar/ElementSidebar';
import { Canvas } from './features/canvas/Canvas';
import { PropertiesPanel } from './features/properties-panel/PropertiesPanel';
import { PreviewToolbar } from './components/PreviewToolbar';


function App() {
  // --- UNDO/REDO STATE MANAGEMENT ---
  const [history, setHistory] = useState([[]]); // Array of element arrays
  const [currentHistoryIndex, setCurrentHistoryIndex] = useState(0);
  const elements = history[currentHistoryIndex]; // Derived state
  
  const [selectedElementId, setSelectedElementId] = useState(null);
  const [previewMode, setPreviewMode] = useState('desktop');

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));
  const selectedElement = elements.find((el) => el.id === selectedElementId);

  // --- CENTRALIZED STATE UPDATE FUNCTION ---
  // All state changes must go through this function to manage history
  const updateElementsAndHistory = useCallback((newElements) => {
    const newHistory = history.slice(0, currentHistoryIndex + 1);
    setHistory([...newHistory, newElements]);
    setCurrentHistoryIndex(newHistory.length);
  }, [history, currentHistoryIndex]);

  const deleteElement = (elementId) => {
    const newElements = elements.filter((el) => el.id !== elementId);
    updateElementsAndHistory(newElements);
    if (selectedElementId === elementId) {
      setSelectedElementId(null);
    }
  };

  const duplicateElement = (elementId) => {
    const elementToDuplicate = elements.find((el) => el.id === elementId);
    if (!elementToDuplicate) return;
    const newElement = { ...elementToDuplicate, id: uuidv4(), props: { ...elementToDuplicate.props } };
    const index = elements.findIndex((el) => el.id === elementId);
    const newElements = [...elements.slice(0, index + 1), newElement, ...elements.slice(index + 1)];
    updateElementsAndHistory(newElements);
  };
  
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id.toString().startsWith('sidebar-') && over.id === 'canvas') {
      const type = active.data.current?.type;
      if (type) {
        const newElement = createNewElement(type);
        updateElementsAndHistory([...elements, newElement]);
        setSelectedElementId(newElement.id);
      }
      return;
    }

    const activeIndex = elements.findIndex((el) => el.id === active.id);
    const overIndex = elements.findIndex((el) => el.id === over.id);
    if (activeIndex !== -1 && overIndex !== -1 && active.id !== over.id) {
      const newElements = arrayMove(elements, activeIndex, overIndex);
      updateElementsAndHistory(newElements);
    }
  };

  const handleUpdateElement = (elementId, newProps) => {
    const newElements = elements.map((el) =>
      el.id === elementId ? { ...el, props: { ...el.props, ...newProps } } : el
    );
    updateElementsAndHistory(newElements);
  };
  
  // --- UNDO/REDO & SAVE/LOAD FUNCTIONS ---
  const canUndo = currentHistoryIndex > 0;
  const canRedo = currentHistoryIndex < history.length - 1;

  const undo = () => {
    if (canUndo) setCurrentHistoryIndex(currentHistoryIndex - 1);
  };
  const redo = () => {
    if (canRedo) setCurrentHistoryIndex(currentHistoryIndex + 1);
  };

  const saveToLocalStorage = () => {
    localStorage.setItem('websiteBuilderElements', JSON.stringify(elements));
    alert('Project saved!');
  };
  const loadFromLocalStorage = () => {
    const savedElements = localStorage.getItem('websiteBuilderElements');
    if (savedElements) {
      const parsedElements = JSON.parse(savedElements);
      updateElementsAndHistory(parsedElements);
      setSelectedElementId(null);
    } else {
      alert('No saved project found.');
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="app-container">
        <ElementSidebar />
        <div className="main-content">
          <PreviewToolbar
            activeMode={previewMode}
            onModeChange={setPreviewMode}
            onSave={saveToLocalStorage}
            onLoad={loadFromLocalStorage}
            onUndo={undo}
            onRedo={redo}
            canUndo={canUndo}
            canRedo={canRedo}
          />
          <Canvas
            elements={elements}
            selectedElementId={selectedElementId}
            onSelectElement={setSelectedElementId}
            previewMode={previewMode}
          />
        </div>
        <PropertiesPanel
          selectedElement={selectedElement}
          onUpdateElement={handleUpdateElement}
          onDeleteElement={deleteElement}
          onDuplicateElement={duplicateElement}
        />
      </div>
    </DndContext>
  );
}

export default App;