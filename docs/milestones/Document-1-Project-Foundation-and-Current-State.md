# Document 1 — Project Foundation and Current State

**Project:** School Management System (SMS)
**Product Owner:** QuestLabs
**Repository:** `school-management-system`
**Document Type:** Project Foundation & Current State
**Status:** Active Milestone Record
**Version:** 1.0
**Date:** August 2026

---

## 1. Project Overview

The School Management System (SMS) is being developed as a comprehensive school administration and academic management platform.

The system has evolved from an initial School Results System into a broader School Management System.

The product architecture is intentionally designed to support future commercialisation by QuestLabs without coupling the technical architecture to a final commercial product name.

A future commercial name may become **QuestSMS** or another QuestLabs education product name.

The architecture therefore remains product-name independent.

---

## 2. Product Vision

The long-term vision is a unified platform through which a school can manage its major administrative, academic, student, staff, financial and communication operations.

The system is being designed as one integrated platform rather than a collection of disconnected applications.

Major domains include:

* Core Setup
* Academic Structure
* Student Management
* Staff Management
* Subjects
* Teaching & Allocation
* Assessment
* Results
* Attendance
* Finance
* Communication
* Reports & Analytics
* Users & Security
* Settings

---

## 3. Technical Foundation

The current application follows a layered full-stack architecture.

### Frontend

* Next.js
* React
* TypeScript
* Reusable UI component architecture
* Feature-oriented component organisation
* Service/API separation

### Backend

* Node.js
* Express
* TypeScript
* Repository layer
* Service layer
* Controller layer
* Route layer

### Database

* PostgreSQL

The architecture intentionally separates:

```text
Frontend
    ↓
Frontend Service
    ↓
API Layer
    ↓
HTTP
    ↓
Routes
    ↓
Controllers
    ↓
Services
    ↓
Repositories
    ↓
PostgreSQL
```

This structure is now the established development pattern for future modules.

---

## 4. Git & Repository

The project is maintained in Git.

Current repository:

`https://github.com/mrquest36-commits/school-management-system.git`

The repository was originally associated with the School Results System name but has subsequently moved to the School Management System repository.

The local Git remote has been updated accordingly.

Git is the source-control and project-history mechanism.

GitHub is the remote repository and project backup.

---

## 5. Development Philosophy

The project has moved from page-oriented development toward **business-module development**.

The development principle is:

```text
Design
   ↓
Architecture
   ↓
Database
   ↓
Backend
   ↓
Frontend
   ↓
Testing
   ↓
Freeze
   ↓
Next Module
```

A module is considered complete when its core business functionality works end-to-end.

After a module is frozen:

* New features are deferred.
* Bugs may be fixed.
* Security issues may be fixed.
* Performance issues may be fixed.
* Cosmetic improvements are collected for the later Premium Polish phase.

This prevents continuous redesign of individual modules while the overall product remains incomplete.

---

## 6. Completed Foundation

The following foundation has been established:

* Project architecture
* PostgreSQL integration
* Express API
* Next.js frontend
* Application shell
* Dashboard
* Reusable UI components
* Student foundation
* School Profile
* Academic Years
* Terms
* Settings foundation
* Feature-oriented frontend structure
* Layered backend architecture
* Reusable CRUD patterns

---

## 7. Student Module

The Student Module was the original functional foundation of the system.

It is now considered:

**Complete → Tested → Frozen**

The module includes the student-management foundation and has established reusable patterns for:

* Forms
* Tables
* Search
* Statistics
* Student records
* Student detail pages
* Create/edit workflows
* API communication
* Validation
* Reusable UI components

The Student Module is no longer considered the architectural root of the system.

The Core Setup and Academic Structure now provide the foundation upon which students and future modules depend.

---

## 8. Dashboard

The dashboard has progressed beyond placeholder content.

It includes:

* Professional dashboard layout
* Live statistics
* Charts
* Backend connectivity
* Reusable dashboard components
* School identity integration foundation

The long-term goal is for dashboard information to be derived from real system data rather than hardcoded values.

---

## 9. School Profile Module

The School Profile Module has been completed and frozen as version 1.0.

### Status

**Complete → Tested → Frozen**

### Frontend architecture

```text
SchoolProfileForm
    ├── SchoolInfoCard
    ├── ContactInfoCard
    ├── AddressCard
    └── InstitutionIdentityCard
            ↓
      school.service.ts
            ↓
        school API
```

### Backend architecture

```text
Routes
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
PostgreSQL
```

### Implemented functionality

* Load existing school information
* Update school information
* Save changes
* Unsaved-change detection
* Loading state
* Form state management
* Validation
* Layered backend
* Layered frontend
* Reusable hook pattern
* API integration

The School Profile module established the reusable architecture that subsequent CRUD modules follow.

---

## 10. Academic Years Module

The Academic Years Module has been completed functionally.

### Backend

Implemented:

* Get Academic Years
* Create Academic Year
* Update Academic Year
* Archive Academic Year
* Restore Academic Year
* Set Current Academic Year
* Business-rule validation
* Duplicate prevention
* Appropriate HTTP status handling
* Repository → Service → Controller architecture

### Frontend

Implemented:

* Academic Year table
* Create modal
* Edit modal
* Validation
* Archive confirmation
* Restore confirmation
* Set Current confirmation
* Automatic refresh
* Error handling
* Frontend service layer
* Frontend API layer

### Status

**Functionally Complete**

The module is ready for later Premium Polish improvements.

---

## 11. Terms Module

The Terms module has also been implemented following the established Academic Years architecture.

A Term belongs to an Academic Year.

Important business rules include:

1. Every Term must belong to one Academic Year.
2. Term names may repeat across different Academic Years.
3. Term uniqueness is therefore scoped to the Academic Year.
4. Only one Term may be current within an Academic Year.
5. Archived Terms cannot become current.
6. The current Term cannot be archived.

Implemented functionality includes:

* Term listing
* Term creation
* Term editing
* Term archiving
* Term restoration
* Set Current Term
* Validation
* Confirmation workflows
* Automatic refresh
* API integration

The Terms module is considered the next completed foundation layer following Academic Years.

---

## 12. Core Architectural Decision: Academic Context

Academic records must be associated with an Academic Year.

The system therefore treats Academic Year as a required context for academic operations.

Future modules such as:

* Results
* Attendance
* Timetables
* Fees
* Promotions
* Report Cards

must preserve their academic context rather than mixing historical and current records.

Terms provide the next level of academic context where applicable.

---

## 13. Core Architectural Decision: Enrollment

The Student table is intended to contain relatively permanent student identity information.

Academic placement is not treated as permanent student identity.

Instead, the system uses the concept of **Enrollment**.

Example:

```text
Student
Kwame Mensah

2026/2027 → Primary 4A
2027/2028 → Primary 5A
2028/2029 → Primary 6B
2029/2030 → JHS 1A
```

Historical academic placement must not be overwritten.

Future modules such as:

* Attendance
* Results
* Fees
* Behaviour
* Promotion
* Report Cards

should reference the appropriate enrollment or academic context rather than relying solely on the Student record.

---

## 14. Core Academic Hierarchy

The long-term academic structure is:

```text
School
   ↓
Academic Year
   ↓
Academic Term
   ↓
Academic Level
   ↓
Class
   ↓
Stream
   ↓
Enrollment
   ↓
Student
```

This hierarchy is intended to preserve historical academic context while supporting different school structures.

---

## 15. Subjects and Teaching Allocation

Teachers are not permanently attached to a Class.

A class may have multiple teachers.

For example:

```text
JHS 1A
 ├── Mathematics → Teacher A
 ├── English → Teacher B
 ├── Science → Teacher C
 └── Computing → Teacher D
```

The system therefore uses a subject-allocation concept:

```text
Teacher
    ↑
    │
Subject Allocation
    │
    ↓
Subject
    ↑
    │
Class / Stream
```

A teacher can teach the same subject to multiple classes.

This structure will later support:

* Timetables
* Teacher workload
* Results entry
* Role-based result permissions
* Class-subject reporting
* Teacher performance reporting

---

## 16. Multi-School Architecture

The system is being designed with future multi-school capability in mind.

Even if version 1 initially supports one school, major business entities should be capable of being associated with a School.

This avoids unnecessary structural redesign when commercial multi-school functionality is introduced.

The school is therefore treated as the root institutional entity.

---

## 17. Settings Architecture

Settings is being treated as a dedicated area rather than a collection of unrelated sidebar items.

The intended structure is:

```text
Settings
 ├── School Profile
 ├── Academic Years
 ├── Academic Terms
 ├── Academic Levels
 ├── Classes
 ├── Streams
 ├── Subjects
 ├── Teachers
 ├── Users
 ├── Roles
 └── System Preferences
```

The main application navigation is intended to remain high-level:

```text
Dashboard
Students
Academics
Finance
Reports
Settings
```

This keeps the primary navigation manageable as the system grows.

---

## 18. Feature Package Architecture

The project is adopting feature-oriented organisation.

Feature-specific components belong within their respective domain.

For example:

```text
components/
    academic-years/
        AcademicYearPage
        AcademicYearToolbar
        AcademicYearTable
        AcademicYearModal
        AcademicYearForm
```

Reusable framework components belong in the shared UI layer:

```text
components/ui/
    Button
    Card
    Table
    Modal
    Badge
    Alert
    Input
    Pagination
    SearchBar
    ConfirmDialog
```

This separation is now an important architectural convention.

---

## 19. Minimum Module Completion Standard

Every future module should be considered functionally complete only when the following are addressed where applicable:

* Database
* Repository
* Service
* Controller
* Routes
* API
* Frontend Service
* Page
* Table/List
* Modal
* Form
* Create
* Read
* Update
* Archive/Delete
* Validation
* Error handling
* Business rules
* Confirmation workflows
* Testing

Only after these are complete should the module be frozen.

---

## 20. Premium Polish Strategy

Visual refinement is intentionally separated from core functionality.

The Premium Polish phase will address:

* Page headers
* Statistics cards
* Advanced tables
* Search
* Filtering
* Pagination
* Empty states
* Loading skeletons
* Animations
* Action menus
* Icons
* Date formatting
* Toast notifications
* Confirmation dialogs
* Mobile responsiveness
* Accessibility
* Performance
* Consistent branding

A running Premium Polish List will be maintained throughout development.

This prevents cosmetic improvements from interrupting functional module delivery.

---

## 21. Current Development Roadmap

### Foundation

* Project architecture
* Dashboard
* School Profile
* Academic Years
* Academic Terms

### Academic Structure

* Academic Levels
* Classes
* Streams / Class Arms
* Subjects
* Departments
* Houses where applicable
* Timetables

### People

* Students
* Guardians
* Teachers
* Staff

### Academic Operations

* Enrollment
* Attendance
* Assessments
* Results
* Report Cards
* Promotions
* Graduation

### Administration

* Users
* Roles
* Permissions
* Announcements
* Events
* Settings

### Finance

* Fee Structures
* Billing
* Payments
* Receipts
* Debtors

### Communication

* SMS
* Email
* Notifications
* Parent Portal
* Teacher Portal
* Student Portal

---

## 22. Current Project State

The project has moved from foundational architecture into **rapid module implementation**.

The architecture is sufficiently established that future modules should primarily reuse existing patterns rather than introduce new architectural approaches without a documented reason.

The immediate development focus is therefore:

**Complete Academic Structure → People → Academic Operations → Assessment → Administration → Finance → Communication.**

---

## 23. Documentation Policy

Documentation is now considered part of the project itself.

It is not an afterthought.

From this milestone onward, every major project milestone must result in the creation or update of an appropriate milestone document.

Milestone documentation should record:

* What was completed
* What was tested
* Architectural decisions
* Business rules
* Database changes
* Major implementation decisions
* Current status
* Known gaps
* Deferred work
* Next milestone

The milestone documents will be maintained under:

```text
docs/
└── milestones/
```

Code itself remains maintained in the GitHub repository.

Documentation complements the code by preserving the project's architectural and product history.

---

## 24. Source-Control Policy

Major milestone documentation and significant project changes should be committed to Git.

Where appropriate, milestone commits should be pushed to GitHub.

The repository therefore serves as both:

* Source-code history
* Project milestone history

This creates a recoverable record of how the system evolved.

---

## 25. Current Milestone

**Milestone:** Foundation + Core Setup Architecture
**Status:** Active / Transitioning to Academic Structure
**Completed Major Modules:**

* Student Module
* Dashboard Foundation
* School Profile
* Academic Years
* Terms

**Next Major Development Area:**

Academic Structure → Academic Levels → Classes → Streams

---

## 26. Engineering Principle

The project is no longer being developed as a simple school-results application.

It is being developed as a scalable School Management System with commercial potential.

The guiding principle is:

> **Build the business model first, then build the features that operate that model.**

The architecture must therefore preserve history, maintain clear business relationships, enforce business rules, and allow future modules to connect without structural redesign.
