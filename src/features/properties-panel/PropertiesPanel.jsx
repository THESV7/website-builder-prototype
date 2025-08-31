import React from 'react';
import { HeaderProperties } from './HeaderProperties';
import { TextBlockProperties } from './TextBlockProperties';
import { ImageProperties } from './ImageProperties';
import { ButtonProperties } from './ButtonProperties';

// --- ICONS ---
const DuplicateIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m9.375 2.25c.621 0 1.125.504 1.125 1.125v3.375m-13.5 0V9.375c0-.621.504-1.125 1.125-1.125h3.375m-1.5-1.5s-1.5-.882-1.5-1.875M10.5 9.75V3" />
    </svg>
);
const DeleteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);


export function PropertiesPanel({ selectedElement, onUpdateElement, onDeleteElement, onDuplicateElement }) {
  if (!selectedElement) {
    return (
      <div className="properties-panel">
        <div className="placeholder">Select an element to see its properties.</div>
      </div>
    );
  }

  const handleUpdate = (propName, propValue) => {
    onUpdateElement(selectedElement.id, { [propName]: propValue });
  };

  const renderProperties = () => {
    switch (selectedElement.type) {
      case 'Header':
        return <HeaderProperties props={selectedElement.props} onUpdate={handleUpdate} />;
      case 'TextBlock':
        return <TextBlockProperties props={selectedElement.props} onUpdate={handleUpdate} />;
      case 'Image':
        return <ImageProperties props={selectedElement.props} onUpdate={handleUpdate} />;
      case 'Button':
        return <ButtonProperties props={selectedElement.props} onUpdate={handleUpdate} />;
      case 'Spacer':
        return <div>No properties to edit.</div>;
      default:
        return <div>No properties available for this element.</div>;
    }
  };

  return (
    <div className="properties-panel">
      <div className="panel-header">
        <h3>{selectedElement.type} Properties</h3>
        <div className="element-actions">
          <button
            className="action-button duplicate"
            onClick={() => onDuplicateElement(selectedElement.id)}
          >
            <DuplicateIcon />
            Duplicate
          </button>
          <button
            className="action-button delete"
            onClick={() => onDeleteElement(selectedElement.id)}
          >
            <DeleteIcon />
            Delete
          </button>
        </div>
      </div>
      {renderProperties()}
    </div>
  );
}