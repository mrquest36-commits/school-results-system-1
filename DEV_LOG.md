# PROJECT DEV LOG

## Project Name

**School Management System (SMS)**

> **Note:** The local folder is still named `SchoolResultsSystem/frontend` because Windows prevented renaming it while the project was open. It will be renamed later to match the project's new scope.

---

## 1. Current Goal

Build a scalable, professional School Management System using modern software architecture rather than page-by-page development.

The immediate focus is the **Student Management Module**, specifically building a reusable form system before implementing form validation, submission, and backend integration.

Current feature in progress:

**Student Registration (Add Student)**

---

## 2. Architecture Overview

### Frontend

* Next.js (App Router)
* TypeScript
* React
* Tailwind CSS

Architecture philosophy:

* Reusable UI components
* Reusable Field components
* Feature-specific components
* Data separated from UI
* Scalability before speed

### Backend

Not implemented yet.

Planned:

* REST API
* Modular backend architecture

### Database

Not implemented yet.

Planned to support:

* Students
* Teachers
* Subjects
* Classes
* Results
* Attendance
* Fees
* Parents
* Staff

### Authentication

Not implemented yet.

Planned:

* Role-based authentication
* Admin
* Teacher
* Staff

### APIs

Not implemented yet.

Current development uses local mock data.

---

## 3. Folder Summary

Current important folders:

app/

* Dashboard
* Students
* Add Student page

components/

layout/

* AppLayout

students/

* StudentForm
* StudentRow

ui/

* Button
* Card
* Input
* InputField
* Select
* PageHeader
* Table
* StatCard
* Label
* FormField (currently minimal and intentionally unused)

data/

* dashboard.ts
* students.ts

types/

* student.ts

Future folders planned:

services/

* API calls

hooks/

* Custom hooks

utils/

* Helpers

constants/

* Shared constants

---

## 4. Completed Work

Project foundation

✅ App Layout

✅ Dashboard

✅ Responsive Stat Cards

Dashboard data

✅ dashboard.ts created

Dashboard generated using .map()

Reusable UI

✅ Button

* Variants
* Sizes
* href support
* onClick support

✅ Card

✅ Table

✅ PageHeader

Students Module

✅ Student type

✅ Student mock data

✅ StudentRow component

✅ Students page

✅ Add Student page

Navigation

✅ Add Student button navigates to

/students/add

Forms

✅ Input component

Reusable styled HTML input

✅ InputField component

Supports:

* label
* name
* value
* placeholder
* required
* controlled input

Student Form

Current fields:

* First Name
* Last Name
* Guardian Name
* Guardian Phone

Uses:

* useState
* controlled components
* single formData object

Architecture decisions

✅ One reusable StatCard

instead of multiple cards

✅ One reusable Button

instead of different buttons

✅ One formData object

instead of many useState variables

---

## 5. Current Issue

Currently building the reusable Form Design System.

A reusable SelectField component is the next priority.

A TypeScript alias issue was discovered:

Import using:

@/components/ui/Input

does not resolve correctly.

Relative import:

./Input

works correctly.

Current workaround:

Use relative imports for components in the same folder until the alias configuration is investigated later.

No application functionality is blocked.

---

## 6. Next Steps

Immediate

1. Build SelectField

2. Update StudentForm with:

* Gender
* Class
* Status

3. Create reusable dropdown architecture

Then

4. Student ID generation

Format:

SCH-2026-001

5. Validation

6. Save Student

7. Edit Student

8. Delete Student

9. Search

10. Pagination

11. Backend integration

Long-term modules

* Teachers
* Classes
* Subjects
* Results
* Attendance
* Parents
* Staff
* Fees
* Reports

---

## 7. Important Decisions

Architecture

The project is being built as a **School Management System**, not merely a School Results System.

Development Philosophy

The project prioritizes:

* Reusability
* Scalability
* Maintainability
* Clean architecture

Coding Principles

Avoid duplicate components.

Prefer reusable abstractions.

Update existing components instead of rewriting unnecessarily.

Think long-term before implementing features.

Build foundations before business logic.

Component Layers

UI Layer

* Button
* Input
* Select
* Card
* Table

Field Layer

* InputField
* SelectField (next)

Feature Layer

* StudentForm
* TeacherForm
* ParentForm

Data Strategy

Business data is separated from UI.

Static mock data lives in the data/ folder.

Types live in the types/ folder.

UI components never hardcode business values.

Mentoring Workflow

Development follows an engineering-first approach:

1. Discuss architecture before coding.

2. Build reusable foundations.

3. Verify each step.

4. Debug using evidence instead of guessing.

5. Keep the project production-ready at every stage.

This workflow is intentional and should be maintained throughout the project's development.
