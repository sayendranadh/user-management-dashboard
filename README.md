# User Management Dashboard

A responsive React admin dashboard for managing users from the JSONPlaceholder fake REST API. The app supports reading, searching, filtering, sorting, adding, editing, deleting, pagination, client-side validation, and friendly API error handling.

## Project Overview

This project uses `https://jsonplaceholder.typicode.com/users` as the backend API. JSONPlaceholder accepts `GET`, `POST`, `PUT`, and `DELETE` requests, but it does not persist write operations permanently. To keep the interface responsive, successful create, update, and delete responses are reflected in local React state.

## Installation

```bash
npm install
```

## Running the Project

Start the local development server:

```bash
npm run dev
```

Build production assets:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The development server runs at `http://127.0.0.1:5173`.

## Folder Structure

```text
user-management-dashboard/
├── index.html
├── src/
│   ├── api/
│   │   └── userService.js
│   ├── components/
│   │   ├── ConfirmDelete.jsx
│   │   ├── FilterPopup.jsx
│   │   ├── Header.jsx
│   │   ├── Pagination.jsx
│   │   ├── SearchBar.jsx
│   │   ├── UserForm.jsx
│   │   ├── UserRow.jsx
│   │   └── UserTable.jsx
│   ├── hooks/
│   │   └── useUsers.js
│   ├── styles/
│   │   └── app.css
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.ts
```

## Libraries Used

- React for component-based UI.
- Axios for REST API calls.
- Lucide React for accessible interface icons.
- Vite for the development server and production build.

## Engineering Assumptions

- JSONPlaceholder returns `name` as a single full-name string. The app splits it at the first word: the first word becomes `firstName`, and all remaining words become `lastName`.
- JSONPlaceholder does not provide a department field. During initialization, users are assigned deterministic placeholder departments from this list: Engineering, IT, Sales, Operations, Finance, and Support.
- JSONPlaceholder simulates writes. A successful `POST`, `PUT`, or `DELETE` updates local state so the UI behaves like a complete CRUD dashboard.
- Newly added users receive the API-provided ID when it is unique; otherwise, the app assigns the next local ID.

## Implemented Features

- Structured table with ID, first name, last name, email, department, and actions.
- Real-time search across first name, last name, and email.
- Filter popup for first name, last name, email, and department.
- Bidirectional lexicographical sorting using stable secondary fields.
- Page-size controls with first, previous, next, and last buttons.
- Add and edit modal with required field and email validation.
- Delete confirmation modal.
- Friendly system alerts for failed API requests.
- Responsive layout with horizontal table scrolling on small screens.

## Challenges Faced

JSONPlaceholder is intentionally read-only after each request. The app solves this by using JSONPlaceholder for all four HTTP verbs while keeping successful changes in local React state. Another constraint is the API schema mismatch: the assignment asks for first name, last name, and department, so the app normalizes the response before rendering.

## Future Architectural Improvements

- Replace JSONPlaceholder with a real persistence layer such as Supabase, Firebase, PostgreSQL, or MongoDB.
- Add authentication and role-based administrator permissions.
- Add server-side pagination, filtering, and sorting for larger datasets.
- Add automated tests for validation, sorting, filtering, and pagination helpers.
- Add deployment through Vercel, Netlify, or GitHub Pages.
