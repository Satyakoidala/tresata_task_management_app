# Task Management Application

A modern, feature-rich task management application built with React and TypeScript. Manage your daily tasks with an intuitive UI, powerful search functionality, and persistent local storage.

## 🎯 Features

- **Create & Edit Tasks**: Add new tasks with title and description, or edit existing ones
- **Task Status Management**: Track tasks with three status categories:
    - Pending (Orange)
    - In Progress (Blue)
    - Completed (Green)
- **Search Functionality**: Real-time search across task titles and descriptions
- **Responsive Design**: Mobile-friendly interface with CSS media queries
- **Local Storage Persistence**: All tasks are automatically saved to browser's local storage
- **Modal-based Forms**: Clean, focused task creation and editing experience
- **Accordion UI**: Organized task grouping by status with expandable sections

## 🛠️ Tech Stack

- **Framework**: React 18.2.0
- **Language**: TypeScript 5.9.3
- **Bundler**: Webpack 5
- **Styling**: Plain CSS with CSS variables
- **Build Tools**: Babel, Webpack Dev Server
- **Code Quality**: ESLint, Prettier, Stylelint
- **SVG Support**: SVGR for component-based SVG imports

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── TaskForm.tsx     # Task creation/editing form with modal
│   ├── TaskItem.tsx     # Individual task display
│   ├── TaskList.tsx     # Grouped task list with accordion
│   └── common/
│       └── accordion.tsx # Reusable accordion component
├── types/               # TypeScript type definitions
│   ├── task.ts         # Task type and filter types
│   └── taskForm.ts     # Task form props types
├── utils/               # Utility functions
│   ├── index.ts        # ID generation and date formatting
│   └── constants.ts    # Task status labels and grouping labels
├── styles/              # CSS stylesheets
│   ├── app.css         # Global and layout styles with CSS variables
│   ├── utilities.css   # Reusable utility classes
│   ├── task-form.css   # Form and modal styles
│   ├── task-item.css   # Task item styles
│   ├── task-list.css   # List and accordion styles
│   └── common/
│       └── accordion.css # Accordion component styles
├── assets/              # Static assets
│   ├── chevron-down.svg # Accordion toggle icon
│   └── image.png
└── App.tsx             # Main application component

webpack/
├── webpack.common.js   # Shared webpack configuration
├── webpack.config.js   # Webpack configuration resolver
├── webpack.development.js
└── webpack.production.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server with hot module replacement:

```bash
npm start
```

The application will open at `http://localhost:8080`

### Building

Create an optimized production build:

```bash
npm run build
```

### Code Quality

Run linting checks:

```bash
npm run lint          # Runs both JS and CSS linting
npm run lint:js       # ESLint only
npm run lint:css      # Stylelint only
```

Format code with Prettier:

```bash
npm run prettier      # (if configured)
```

## 💾 Local Storage

Tasks are automatically persisted to the browser's localStorage under the key `"tasks"`. This data survives page refreshes and browser restarts.

## 🎨 Styling Architecture

The project uses a centralized CSS variable system for consistent theming:

- `--royal-blue: #034EA2` - Primary brand color
- `--powdered-blue: #F3F6F9` - Light background
- `--text-muted: #999` - Muted text color
- `--text-secondary: #666` - Secondary text
- `--border-light: #e0e0e0` - Light borders
- `--border-muted: #ddd` - Muted borders
- `--bg-light: #f5f5f5` - Light background
- `--bg-lighter: #f9f9f9` - Lighter background

Reusable utility classes are defined in `styles/utilities.css` for input and button components.

## 🔄 Component Communication

The app uses React's lifting state pattern for component communication:

- Parent component (`App.tsx`) manages task state
- Modal state is controlled by the parent
- Search query filtering happens at the parent level
- Task updates propagate through callback props

## 📱 Responsive Breakpoints

The app is optimized for mobile devices with breakpoints at `600px` width:

- Header padding adjusts for smaller screens
- Container padding is removed on mobile
- Task content spans full width on mobile

## 🎓 Without Create React App

This project demonstrates building a complete React application without Create React App, with:

- Custom Webpack configuration from scratch
- Babel setup for JSX and TypeScript transformation
- CSS loading and hot module replacement
- Development and production build configurations
- SVG as React components support

## 📝 License

This project is part of a Tresata hands-on task.
