# Drag-and-Drop Website Builder Prototype

This project is a functional prototype of a modern, intuitive drag-and-drop website builder built with React, focusing on a clean user experience and a scalable architecture.

## 1. Key Features Implemented

The prototype successfully implements the core requirements and several advanced features:

* **Intuitive Drag & Drop:** Users can drag elements from a component sidebar and reorder them on the canvas.
* **Real-Time Editing:** A "what you see is what you get" properties panel allows for instant customization of text, colors, links, and more.
* **Component Library:** A scalable system with several built-in elements: Header, Text Block, Image, Button, and Spacer.
* **Responsive Previews:** A toolbar allows users to instantly preview the canvas in Desktop, Tablet, and Mobile viewports.
* **Undo / Redo:** Full history management allows users to undo and redo their actions, providing a crucial safety net.
* **Element Actions:** Users can easily duplicate or delete any element on the canvas.
* **Local Storage Persistence:** A "Save" and "Load" feature that persists the entire page layout to the browser's local storage, preventing lost work.

## 2. Architecture & Technical Decisions

My primary focus was building a clean, modern, and scalable foundation.

* **State Management (Single Source of Truth):** The application's state is centrally managed within the main `App.jsx` component. The entire state of the page is represented by an array of element objects. For the undo/redo feature, I implemented a history stack where each entry is a snapshot of the elements array. This ensures a single source of truth and predictable state transitions.
* **Feature-Based Folder Structure:** Instead of a flat `components` directory, the project is organized by features (`canvas`, `sidebar`, `properties-panel`). This makes the codebase easier to navigate, scale, and maintain as new features are added.
* **Drag & Drop Solution (`dnd-kit`):** I chose `d-nd-kit` as it is a modern, lightweight, and highly performant library. A key challenge was differentiating between a "click" (to select an element) and a "drag" (to move it). I solved this by configuring the library's sensors to require a minimum pointer movement (5px) before initiating a drag, ensuring a smooth and bug-free user experience.

## 3. Tech Stack

* **Framework:** React (using Vite for a fast development environment)
* **Drag & Drop:** `@dnd-kit`
* **Styling:** Plain CSS with a modern design system (using CSS variables for consistency)
* **Unique IDs:** `uuid` library

## 4. How to Run Locally

1.  Clone the repository:
    ```bash
    git clone [Your GitHub Repo URL]
    ```
2.  Navigate to the project directory:
    ```bash
    cd [project-directory]
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Run the development server:
    ```bash
    npm run dev
    ```