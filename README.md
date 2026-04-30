# miseOS Web Client

A kitchen management platform for professional canteens — from dish proposals to published menus.

This repository contains the React frontend for the miseOS system. It connects to a Java 17 + Javalin backend REST API.

---

## Project Status

This project is currently in development.

- Backend system is fully implemented and deployed
- Frontend is actively being developed
- UI and workflow integration are ongoing

---

## Overview

miseOS digitizes the full kitchen planning workflow:

- Line cooks submit dish proposals
- Head chefs review and approve dishes
- Weekly menus are planned and published
- Ingredient requests are aggregated into shopping lists
- Multilingual menus are available for guests

The name comes from "mise en place", meaning everything in its place before service.

---

## Frontend Scope

The React application focuses on:

- Role-based interface (HEAD_CHEF, SOUS_CHEF, LINE_COOK)
- Dish suggestion workflow (create, review, approve)
- Weekly menu management
- Ingredient request handling
- Shopping list overview
- Real-time notifications via WebSocket
- Public menu view without authentication

---

## Backend

The backend is built with:

- Java 17
- Javalin
- PostgreSQL
- JWT authentication
- Hibernate (JPA)
- Docker and GitHub Actions CI/CD

Architecture principles:

- Layered structure (Controller → Service → DAO)
- Rich domain model
- Middleware-based security
- Interface-driven design for testability
- AI-assisted ingredient normalization
- Real-time updates via WebSocket and SSE

---

## Tech Stack (Frontend)

- React
- React Router
- Axios
- Vite
- ESLint / Prettier
- CSS Variables

---

## Authentication

The API uses JWT authentication.


Authorization: Bearer <token>


Login endpoint:


POST /auth/login


---

## Roles

| Role       | Access |
|------------|--------|
| HEAD_CHEF  | Full access |
| SOUS_CHEF  | Management features |
| LINE_COOK  | Own submissions only |
| PUBLIC     | Read-only menu access |

---

## API Base URL


https://miseos.corral.dk/api/v1


---

## Key Features (Frontend)

- Dish proposal workflow
- Weekly menu management
- Ingredient requests
- Shopping list overview
- Live notifications
- Public menu view

---

## Project Progress

- Backend core system completed
- Frontend in development

---

## Documentation

Backend documentation:
https://corral.dk/miseos-api-doc

---

## Architecture Note

The system is designed around a structured kitchen workflow, moving from fragmented manual processes to a centralized digital system for planning, approval, and execution.