import React from 'react';

export function TextBlockProperties({ props, onUpdate }) {
  return (
    <>
      <div className="form-group">
        <label>Content</label>
        <textarea
          rows="5"
          value={props.content || ''}
          onChange={(e) => onUpdate('content', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Font Size (px)</label>
        <input
          type="number"
          value={props.fontSize || 16}
          onChange={(e) => onUpdate('fontSize', e.target.value)}
        />
      </div>
    </>
  );
}