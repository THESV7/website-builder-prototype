import React from 'react';

// This component decides which actual HTML element to render
export function ElementRenderer({ element }) {
  const { type, props } = element;

   const buttonStyles = {
    backgroundColor: '#4f46e5',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '6px',
    textDecoration: 'none',
    display: 'inline-block',
    textAlign: 'center',
    border: 'none',
    cursor: 'pointer',
  };
  
  switch (type) {
    case 'Header':
      // The 'level' prop determines if it's an h1, h2, etc.
      const Tag = props.level || 'h1';
      return <Tag style={{ textAlign: props.alignment, color: props.color }}>{props.text}</Tag>;

    case 'TextBlock':
      return <p style={{ fontSize: `${props.fontSize}px` }}>{props.content}</p>;
      
    case 'Image':
      return <img src={props.src} alt={props.alt} style={{ maxWidth: '100%', height: 'auto' }} />;

    case 'Button':
      return <a href={props.link || '#'} style={buttonStyles}>{props.text}</a>;
    
    case 'Spacer':
      return <div style={{ height: `${props.height || 20}px` }}></div>;
      
    default:
      return <div>Unknown element type</div>;
  }
}