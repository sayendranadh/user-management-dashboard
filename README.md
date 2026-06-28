# 🚀 User Management Dashboard

> **A modern React Admin Dashboard for managing users with a complete CRUD workflow.**
> Built as part of a frontend engineering assignment to demonstrate React architecture, API integration, reusable components, state management, validation, and responsive UI design.

---

## ✨ Overview

Welcome to the **User Management Dashboard**!

This project transforms the **JSONPlaceholder** fake REST API into a fully functional administrator dashboard where users can:

* 👀 View users
* 🔍 Search instantly
* 🎯 Filter by multiple fields
* ↕️ Sort data
* ➕ Add new users
* ✏️ Edit existing users
* 🗑️ Delete users safely
* 📄 Navigate using pagination

Although **JSONPlaceholder** doesn't permanently save data, the application provides a seamless CRUD experience by intelligently synchronizing successful API responses with local React state.

---

# 🎯 Project Goals

This assignment demonstrates the ability to build a production-style React application using:

* Clean component architecture
* REST API integration
* Custom Hooks
* Reusable utility functions
* Client-side validation
* Responsive UI
* State management
* Error handling
* Modern React best practices

---

# 🛠️ Tech Stack

| Technology      | Purpose                  |
| --------------- | ------------------------ |
| ⚛️ React        | Component-based UI       |
| ⚡ Vite          | Fast development & build |
| 📡 Axios        | API communication        |
| 🎨 Lucide React | Beautiful icons          |
| 🎯 CSS          | Responsive styling       |

---

# 📦 API

This project consumes data from:

```text
https://jsonplaceholder.typicode.com/users
```

Supported HTTP methods:

* ✅ GET
* ✅ POST
* ✅ PUT
* ✅ DELETE

Since JSONPlaceholder is a mock API, write operations aren't permanently stored. To maintain a realistic user experience, successful changes are reflected immediately in local React state.

---

# 🧠 Data Transformation

The API schema doesn't perfectly match the assignment requirements.

### JSONPlaceholder provides

```text
name
email
phone
website
company
address
```

### Dashboard requires

```text
firstName
lastName
department
```

To bridge the gap:

* Full name is split into **First Name** and **Last Name**
* Department is assigned from a deterministic placeholder list:

```text
Engineering
IT
Sales
Operations
Finance
Support
```

This normalization keeps the UI aligned with real-world admin dashboards.

---

# ✨ Features

## 📋 User Table

* ID
* First Name
* Last Name
* Email
* Department
* Action buttons

---

## 🔍 Smart Search

Instant client-side search across:

* First Name
* Last Name
* Email

Results update in real time.

---

## 🎯 Advanced Filtering

Filter users by:

* First Name
* Last Name
* Email
* Department

All filters can be combined for precise results.

---

## ↕️ Sorting

Supports ascending and descending sorting with stable ordering for predictable results.

---

## 📄 Pagination

Includes:

* Page size selector
* First page
* Previous page
* Next page
* Last page
* Disabled navigation when appropriate

---

## ➕ Add User

A clean modal form with validation.

Required fields:

* First Name
* Last Name
* Email
* Department

---

## ✏️ Edit User

Update any user while preserving validation rules.

---

## 🗑️ Delete User

Deletion requires confirmation to prevent accidental removal.

---

## ✅ Validation

Client-side validation checks:

* Required fields
* Valid email format
* Friendly inline error messages

No unnecessary API requests are made when validation fails.

---

## ⚠️ Error Handling

All API failures are handled gracefully.

Instead of crashing, users receive clear and friendly alerts explaining what went wrong.

---

## 📱 Responsive Design

Designed to work smoothly on:

* 💻 Desktop
* 📱 Mobile
* 📲 Tablet

Features include:

* Flexible layouts
* Horizontal table scrolling
* Touch-friendly controls
* Responsive modals

---

# 🏗️ Project Architecture

```
user-management-dashboard/
│
├── src/
│   ├── api/
│   │   └── userService.js
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterPopup.jsx
│   │   ├── UserTable.jsx
│   │   ├── UserRow.jsx
│   │   ├── Pagination.jsx
│   │   ├── UserForm.jsx
│   │   └── ConfirmDelete.jsx
│   │
│   ├── hooks/
│   │   └── useUsers.js
│   │
│   ├── utils/
│   │   ├── helpers.js
│   │   ├── validators.js
│   │   └── constants.js
│   │
│   ├── styles/
│   │   └── app.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── vite.config.ts
└── index.html
```

The application follows a modular structure where each folder has a single responsibility, making the codebase easy to scale and maintain.

---

# 🚀 Installation

Clone the repository and install dependencies.

```bash
npm install
```

---

# ▶️ Run Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://127.0.0.1:5173
```

---

# 📦 Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

# 💡 Engineering Decisions

### Name Parsing

The API returns one `name` field.

Example:

```text
Leanne Graham
```

becomes

```text
First Name : Leanne
Last Name  : Graham
```

---

### Department Mapping

Since the API has no department field, departments are assigned from a predefined list to satisfy assignment requirements while keeping results deterministic.

---

### CRUD Persistence

JSONPlaceholder simulates successful writes but doesn't permanently store changes.

To create a realistic admin experience:

* POST updates local state
* PUT updates local state
* DELETE removes from local state

This keeps the UI responsive and behaves like a real backend.

---

# 🧩 Challenges Solved

### API Schema Mismatch

The provided API didn't include:

* First Name
* Last Name
* Department

A normalization layer converts incoming data into the required dashboard format.

---

### Non-Persistent Backend

Since JSONPlaceholder resets after every request, local React state mirrors successful API responses to preserve the expected CRUD workflow.

---

# 🌱 Future Improvements

If this project were extended into production, I would add:

* 🔐 Authentication & Authorization
* 👥 Role-based access control
* ☁️ Real backend (Supabase/Firebase/PostgreSQL/MongoDB)
* 🔎 Server-side search & filtering
* 📄 Server-side pagination
* 🧪 Unit & integration testing
* 🌙 Dark mode
* 📊 Dashboard analytics
* 📤 CSV / Excel export
* 📥 Bulk user actions
* 🚀 Deployment on Vercel or Netlify

---

# 🎓 What This Project Demonstrates

This assignment showcases practical frontend engineering skills, including:

* ✅ React fundamentals
* ✅ Component-driven architecture
* ✅ REST API integration
* ✅ Axios
* ✅ Custom Hooks
* ✅ State management
* ✅ CRUD operations
* ✅ Data normalization
* ✅ Client-side validation
* ✅ Responsive design
* ✅ Error handling
* ✅ Clean code organization
* ✅ Scalable project structure

---

# 🙌 Final Thoughts

Building this dashboard was an enjoyable opportunity to combine UI development with real-world application architecture. While the backend is intentionally mocked, the frontend has been designed with production-ready practices in mind, focusing on clean code, maintainability, user experience, and scalability.

Thank you for taking the time to review this project. I hope you enjoy exploring it as much as I enjoyed building it! 🚀
