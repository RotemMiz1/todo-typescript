# Todo List 🌸

## Project Description

A responsive task management application developed using React,
TypeScript and Vite as part of a TypeScript course assignment.

The application allows users to create, manage, complete,
delete and filter tasks.

## Features

- Add tasks with an optional description.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by status.
- Save tasks using LocalStorage.
- Display motivational quotes from an external API.
- Handle API errors and loading states.
- Responsive user interface.

## Technologies

- React
- TypeScript
- Vite
- CSS
- LocalStorage
- Fetch API
- ESLint

## Project Components

| Component | Description |
|---|---|
| App | Manages application state and task operations |
| TaskForm | Handles new task creation |
| TaskList | Displays the task list |
| TaskItem | Displays an individual task |
| TaskFilter | Filters tasks by completion status |
| QuoteBox | Fetches and displays external quotes |

## External API

The application uses the Quotable API to retrieve quotes.

If Quotable is unavailable, the application uses DummyJSON
as a fallback.

## Installation

Install the project dependencies:

```bash
npm install
```

## Running the Application

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## Code Validation

```bash
npm run lint
```

## Production Build

```bash
npm run build
```

## Developer

Rotem Mizrachi

Software Engineering Student
