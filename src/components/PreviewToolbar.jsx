import React from 'react';

export function PreviewToolbar({ activeMode,
  onModeChange,
  onSave,
  onLoad,
  onUndo,
  onRedo,
  canUndo,
  canRedo, }) {
  const modes = ['Desktop', 'Tablet', 'Mobile'];

  return (
    <div className="preview-toolbar">
      <div className="toolbar-group">
        <button onClick={onSave}>Save</button>
        <button onClick={onLoad}>Load</button>
      </div>
      <div className="toolbar-group">
        <button onClick={onUndo} disabled={!canUndo}>Undo</button>
        <button onClick={onRedo} disabled={!canRedo}>Redo</button>
      </div>
      <div className="toolbar-group">
        {modes.map(mode => (
          <button
            key={mode}
            className={activeMode === mode.toLowerCase() ? 'active' : ''}
            onClick={() => onModeChange(mode.toLowerCase())}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}