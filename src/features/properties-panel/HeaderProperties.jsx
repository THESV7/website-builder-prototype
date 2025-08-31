import React from 'react';

export function HeaderProperties({ props, onUpdate }) {
  return (
    <>
      <div className="form-group">
        <label>Text</label>
        <input
          type="text"
          value={props.text || ''}
          onChange={(e) => onUpdate('text', e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Level</label>
        <select
          value={props.level || 'h1'}
          onChange={(e) => onUpdate('level', e.target.value)}
        >
          <option value="h1">H1</option>
          <option value="h2">H2</option>
          <option value="h3">H3</option>
        </select>
      </div>
       <div className="form-group">
        <label>Alignment</label>
        <select
          value={props.alignment || 'left'}
          onChange={(e) => onUpdate('alignment', e.target.value)}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>
      <div className="form-group">
        <label>Color</label>
        <input
          type="color"
          value={props.color || '#111827'}
          onChange={(e) => onUpdate('color', e.target.value)}
          style={{padding: '2px', height: '40px'}} // Small style override for color input
        />
      </div>
    </>
  );
}