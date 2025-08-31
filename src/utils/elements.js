// src/utils/elements.js
import { v4 as uuidv4 } from 'uuid';

export const createNewElement = (type) => {
  const newElement = { id: uuidv4(), type, props: {} };
  switch (type) {
    case 'Header':
      newElement.props = { text: 'New Header', level: 'h1', alignment: 'left', color: '#111827' };
      break;
    case 'TextBlock':
      newElement.props = { content: 'This is a new text block.', fontSize: 16 };
      break;
    case 'Image':
      newElement.props = { src: 'https://via.placeholder.com/150', alt: 'Placeholder' };
      break;
    case 'Button':
      newElement.props = { text: 'Click Me', link: '#' };
      break;
    case 'Spacer':
      newElement.props = { height: 20 };
      break;
    default:
      break;
  }
  return newElement;
};