import React from 'react';

export function ImageProperties({ props, onUpdate }) {
  return (
    <>
      <div className="form-group">
        <label>Image URL</label>
        <input
          type="text"
          value={props.src || ''}
          onChange={(e) => onUpdate('src', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Alt Text</label>
        <input
          type="text"
          value={props.alt || ''}
          onChange={(e) => onUpdate('alt', e.target.value)}
        />
      </div>
    </>
  );
}