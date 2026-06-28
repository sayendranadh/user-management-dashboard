# User Management Dashboard

A responsive React admin dashboard for managing users from the JSONPlaceholder fake REST API. The app supports reading, searching, filtering, sorting, adding, editing, deleting, pagination, client-side validation, and friendly API error handling.

## Project Overview

This project uses `https://jsonplaceholder.typicode.com/users` as the backend API. JSONPlaceholder accepts `GET`, `POST`, `PUT`, and `DELETE` requests, but it does not persist write operations permanently. To keep the interface responsive, successful create, update, and delete responses are reflected in local React state.

## Overall Analysis Document

The User Management Dashboard is designed as a practical administrator interface for performing complete CRUD operations on user records. The main goal is to demonstrate how a React frontend can consume a REST API, transform incoming data into application-specific fields, and provide a polished management experience with search, filtering, sorting, validation, pagination, and safe delete handling.

The application uses JSONPlaceholder as the API source. The API provides user objects with fields such as `id`, `name`, `email`, `address`, `phone`, `website`, and `company`. Because the assignment requires `firstName`, `lastName`, and `department`, the app normalizes each API record before storing it in React state. The full `name` value is split into first and last name, while department is assigned from a deterministic placeholder list. This keeps the UI aligned with the required table columns even though the source API has a different schema.

The architecture is intentionally modular. API logic is isolated in `src/api/userService.js`, reusable data transformations live in `src/utils/helpers.js`, validation is handled in `src/utils/validators.js`, and user data operations are coordinated through the `useUsers` custom hook. UI elements are split into focused components such as `Header`, `SearchBar`, `FilterPopup`, `UserTable`, `Pagination`, `UserForm`, and `ConfirmDelete`. This separation keeps the root `App.jsx` responsible for orchestration rather than low-level rendering details.

Search is implemented as real-time client-side matching across first name, last name, and email. Filtering adds targeted multi-field criteria through a popup. Sorting supports bidirectional lexicographical ordering and uses secondary fields to keep results predictable. Pagination limits the number of visible rows and includes page-size controls, first/previous/next/last navigation, and disabled states when navigation is unavailable.

CRUD behavior uses all four required HTTP verbs. Initial records are loaded with `GET`, new users are submitted with `POST`, edits use `PUT`, and deletion uses `DELETE`. Since JSONPlaceholder does not permanently store write operations, the application updates local React state after successful responses. This approach preserves the expected user experience while respecting the limitations of the mock API.

Client-side validation prevents invalid submissions before any API request is made. The add/edit form checks that first name, last name, email, and department are populated, and it validates email format with a regular expression. Errors are displayed beside the affected fields so administrators receive immediate and specific feedback. API failures are caught safely and shown through friendly system alerts instead of allowing the application to crash.

Responsive design is handled with flexible layouts, tap-friendly buttons, modal sizing, and horizontal table scrolling on narrow screens. This allows the dashboard to remain usable across desktop, tablet, and mobile devices while preserving the table format needed for scanning structured records.

Overall, the project demonstrates a complete frontend CRUD workflow using React, Axios, reusable components, custom hooks, data normalization, defensive validation, and graceful error handling. The strongest future improvement would be replacing JSONPlaceholder with a real backend database so created, edited, and deleted records persist across sessions.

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
|-- index.html
|-- src/
|   |-- api/
|   |   `-- userService.js
|   |-- components/
|   |   |-- ConfirmDelete.jsx
|   |   |-- FilterPopup.jsx
|   |   |-- Header.jsx
|   |   |-- Pagination.jsx
|   |   |-- SearchBar.jsx
|   |   |-- UserForm.jsx
|   |   |-- UserRow.jsx
|   |   `-- UserTable.jsx
|   |-- hooks/
|   |   `-- useUsers.js
|   |-- styles/
|   |   `-- app.css
|   |-- utils/
|   |   |-- constants.js
|   |   |-- helpers.js
|   |   `-- validators.js
|   |-- App.jsx
|   `-- main.jsx
|-- package.json
`-- vite.config.ts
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
