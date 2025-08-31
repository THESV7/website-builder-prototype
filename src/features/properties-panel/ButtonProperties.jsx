import React from 'react';

export function ButtonProperties({ props, onUpdate }) {
  return (
    <>
      <div className="form-group">
        <label>Button Text</label>
        <input
          type="text"
          value={props.text || ''}
          onChange={(e) => onUpdate('text', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Link URL</label>
        <input
          type="text"
          placeholder="https://example.com"
          value={props.link || ''}
          onChange={(e) => onUpdate('link', e.target.value)}
        />
      </div>
    </>
  );
}