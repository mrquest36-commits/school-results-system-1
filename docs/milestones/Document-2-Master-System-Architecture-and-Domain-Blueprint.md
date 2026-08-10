# SCHOOL MANAGEMENT SYSTEM (SMS)

## MASTER SYSTEM ARCHITECTURE & DOMAIN BLUEPRINT

**Document:** 2
**Document Type:** Master System Architecture & Domain Blueprint
**Status:** Active Architectural Baseline
**Version:** 1.0
**Project:** School Management System (SMS)
**Implementation Repository:** Project GitHub repository
**Documentation Location:** `docs/milestones/`

---

# 1. Purpose

This document defines the architectural and domain blueprint for the School Management System.

It exists to ensure that future development is based on a stable understanding of:

* the school's business structure;
* the application's major domains;
* database relationships;
* module dependencies;
* architectural principles;
* business rules;
* development standards;
* completed milestones;
* planned capabilities; and
* decisions that must remain consistent as the system grows.

This document is an architectural reference, not a copy of the application's source code.

The implementation source of truth remains the project repository.

---

# 2. Product Identity

## 2.1 Working Product Name

**School Management System (SMS)**

The product name remains generic during development.

Future commercial branding may become:

**QuestSMS**

or another QuestLabs product name.

The architecture must remain independent of the commercial brand.

---

# 3. Product Vision

The School Management System is intended to become a comprehensive platform through which a school can manage its major administrative and academic operations from one system.

The long-term vision is not limited to:

* student registration;
* examination results; or
* attendance.

The platform is intended to support the broader operational lifecycle of a school.

---

# 4. Architectural Philosophy

The project follows these principles:

1. Build around business domains rather than isolated pages.
2. Establish relationships before implementing dependent modules.
3. Separate master data from transactional data.
4. Preserve historical academic information.
5. Prefer reusable components and services.
6. Keep frontend and backend responsibilities separated.
7. Use layered backend architecture.
8. Design for future multi-school capability.
9. Avoid unnecessary duplication.
10. Freeze completed modules and move forward.
11. Defer cosmetic improvements when functionality is incomplete.
12. Document major decisions and milestones as part of development.

---

# 5. System-Level Architecture

The system is organized into major business domains.

```text
School Management System
│
├── Core Setup
├── Academic Structure
├── Student Management
├── Staff / Teacher Management
├── Academic Operations
├── Finance
├── Communication
├── Reports & Analytics
├── Security
└── Settings
```

The exact navigation may evolve as implementation progresses, but the domain separation remains the guiding principle.

---

# 6. Core Setup

Core Setup establishes the configuration upon which the rest of the system depends.

```text
Core Setup
│
├── School Profile
├── Academic Years
├── Academic Terms
├── Academic Levels
├── Classes
├── Streams / Arms
├── Subjects
├── Teachers
├── Users
└── Roles
```

Core Setup contains primarily master/configuration data.

---

# 7. Academic Structure

The academic structure represents the school's organizational hierarchy.

The current conceptual model is:

```text
School
   │
   └── Academic Year
          │
          └── Academic Term
                 │
                 └── Academic Level
                        │
                        └── Class
                               │
                               └── Stream / Arm
```

Students do not exist merely as members of a text-labelled class.

Their academic placement is represented through enrollment.

```text
Stream
   │
   └── Enrollment
          │
          └── Student
```

---

# 8. School

The `schools` entity represents an institution using the system.

The architecture is designed with multi-school capability in mind even if the current product deployment initially operates with a single school.

Conceptually:

```text
School
│
├── Academic Years
├── Academic Terms
├── Academic Levels
├── Classes
├── Streams
├── Subjects
├── Teachers
├── Students
├── Users
└── Other institutional records
```

School ownership must be preserved as the system expands.

---

# 9. School Profile

The School Profile represents the institution's identity and configuration.

The frozen School Profile v1.0 scope includes:

## School Information

* School Name
* School Code
* Motto

## Contact Information

* Email
* Phone
* Website

## Address

* Country
* Region
* City
* Postal Code
* Street Address

## Institution Identity

* Logo
* Primary Colour
* Secondary Colour

## Actions

* Save Changes
* Cancel Changes

The School Profile module is **v1.0 frozen**.

---

# 10. Academic Years

Academic Year is a fundamental context for academic records.

Examples:

```text
2025/2026
2026/2027
2027/2028
```

Academic records should not exist without an appropriate academic-year context.

This applies to areas such as:

* terms;
* enrollment;
* attendance;
* results;
* timetables;
* promotions;
* fees; and
* reporting.

---

# 11. Academic Year Business Rules

The Academic Years module supports:

* Get Academic Years
* Create Academic Year
* Update Academic Year
* Archive Academic Year
* Restore Academic Year
* Set Current Academic Year

Business rules include:

1. Academic year names must not be duplicated.
2. An academic year has a start date.
3. An academic year has an end date.
4. Academic years may be active or archived.
5. Only one academic year may be current.
6. Archived years cannot become current.
7. Current academic years cannot be archived without first changing the current context.

The Academic Years module is currently **functionally complete from a CRUD perspective**.

---

# 12. Academic Terms

Terms belong to an Academic Year.

Conceptually:

```text
Academic Year
│
├── Term 1
├── Term 2
└── Term 3
```

A term cannot exist independently of its academic year.

---

# 13. Academic Term Business Rules

1. Every term belongs to exactly one academic year.
2. Term names may repeat across different academic years.
3. Term uniqueness is therefore based on:

```text
Academic Year + Term Name
```

4. Only one term may be current within an academic year.
5. Archived terms cannot become current.
6. The current term cannot be archived.
7. Terms have start and end dates.

The Terms module follows the established Academic Year architecture:

```text
Frontend
   ↓
API
   ↓
Route
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
PostgreSQL
```

The Terms module has reached the **foundation / CRUD-complete stage** according to the current milestone record.

---

# 14. Academic Levels

Academic Levels represent broad educational stages.

The system must not hard-code these levels because schools may use different structures.

Possible examples include:

* Creche
* Nursery
* KG
* Primary
* JHS
* SHS

A school should be able to configure the levels it actually uses.

---

# 15. Classes

Classes are real domain entities, not text labels stored inside student records.

Example:

```text
Class
JHS 1

Academic Year
2026/2027

Capacity
40

Class Teacher
Optional

Room
Block B Room 3

Status
Active
```

A class may contain one or more streams/arms.

---

# 16. Streams / Arms

Streams or arms allow a class to be divided into groups.

Example:

```text
Primary 4
│
├── A
├── B
└── C
```

Alternative naming may include:

* Blue
* Red
* North
* Science
* Business

The system should not assume that a stream must use alphabetical names.

---

# 17. Teachers

Teachers are independent entities.

A teacher should not simply be assigned permanently to one class.

A teacher may teach:

* one subject;
* multiple classes;
* multiple streams; or
* different classes during the same academic year.

Example:

```text
Mr. Asare
│
├── JHS 1A → Mathematics
├── JHS 2A → Mathematics
└── JHS 3A → Mathematics
```

---

# 18. Subject Master Data

Subjects are reusable master records.

Examples:

* English Language
* Mathematics
* Integrated Science
* Social Studies
* Computing
* RME
* Creative Arts
* Career Technology

A subject is not inherently owned by one class or teacher.

---

# 19. Subject Allocation

The system distinguishes between a **Subject** and a **Subject Allocation**.

A Subject is master data.

A Subject Allocation describes the assignment of:

```text
Teacher
   +
Subject
   +
Class / Stream
   +
Academic Year
```

Example:

```text
JHS 1A
   +
Mathematics
   +
Mr. Asare
   +
2026/2027
```

This model reflects real school operations where one class may have many teachers and one teacher may teach the same subject across several classes.

---

# 20. Class Teacher

A Class Teacher/Form Master/Form Mistress is distinct from subject teaching.

A class may optionally have a Class Teacher.

Responsibilities may include:

* attendance;
* student welfare;
* discipline;
* parent communication;
* general administration.

A Class Teacher does not necessarily teach every subject in the class.

Therefore, Class Teacher assignment is optional.

---

# 21. Enrollment

Enrollment is one of the most important academic entities in the architecture.

The Student record represents the student's relatively permanent identity.

Enrollment represents the student's academic placement during a particular period.

Example:

```text
Student
Kwame Mensah

Enrollments
│
├── 2026/2027 → Primary 4 → A
├── 2027/2028 → Primary 5 → A
├── 2028/2029 → Primary 6 → B
└── 2029/2030 → JHS 1 → A
```

Historical enrollment records must not be overwritten merely because a student progresses to another class.

---

# 22. Student Identity vs Academic History

The Student entity contains identity information such as:

* Student ID
* Admission Number
* First Name
* Last Name
* Date of Birth
* Gender
* Guardian information
* Other permanent/profile information

Academic placement belongs to Enrollment.

This prevents the system from losing historical information when a student:

* progresses;
* repeats;
* transfers;
* withdraws; or
* graduates.

---

# 23. Academic Context

Future academic transactions should generally reference the appropriate enrollment or academic context rather than relying only on the Student record.

Conceptually:

```text
Attendance
   ↓
Enrollment
   ↓
Student
```

```text
Results
   ↓
Enrollment
   ↓
Student
```

```text
Fees
   ↓
Enrollment
   ↓
Student
```

This preserves year-specific history.

---

# 24. Users and Authentication

The system distinguishes between school-domain entities and authentication accounts.

A Student is not automatically a User.

A Teacher is not automatically a User.

A staff member may exist without having a login.

Users represent accounts capable of accessing the application.

Roles and permissions determine what authenticated users can do.

Potential user categories include:

* Administrators
* Teachers
* Accountants
* Librarians
* Other Staff

A shared universal `Person` entity is intentionally **not required for Version 1**.

This may be reconsidered in a future Education ERP evolution.

---

# 25. Master Data vs Transactional Data

The architecture distinguishes between master/configuration data and operational transactions.

## Master / Configuration Data

Examples:

```text
schools
academic_years
academic_terms
academic_levels
classes
streams
subjects
teachers
students
guardians
users
roles
```

## Transactional / Operational Data

Examples:

```text
enrollments
subject_allocations
attendance
assessments
results
fees
payments
timetable records
promotions
```

This separation helps maintain a clean domain model.

---

# 26. Version 1.0 Product Scope

The current engineering target includes:

## Foundation

* Project Architecture
* PostgreSQL
* Express API
* Next.js Frontend
* Dashboard
* UI Design System
* Settings Foundation

## Institution Setup

* School Profile
* Academic Years
* Academic Terms
* Academic Levels
* Classes
* Streams

## Academic Operations

* Subjects
* Teachers
* Students
* Teacher Assignment
* Student Assignment / Enrollment

## Assessment

* Assessments
* Exams
* Results
* Grading
* Positions
* Report Cards

## Polish / Administration

* Authentication
* Permissions
* Notifications
* Search
* Filtering
* Printing
* Exports
* Audit Logs

The precise implementation order may change when dependencies require it, but architectural dependencies take precedence over arbitrary page order.

---

# 27. Current Completed Milestones

## Student Module

**Status: v1.0 FROZEN**

Completed:

* Add Student
* View Student
* Edit Student
* Delete Student
* Student Details
* Search
* Filtering
* Pagination
* Statistics
* Confirmation dialogs
* Toast notifications
* REST API
* PostgreSQL
* Repository Layer
* Service Layer
* Controller Layer
* Server-side pagination
* Server-side searching
* Server-side filtering

Deferred to Version 2:

* Excel export
* PDF export
* Printing
* Bulk import
* Bulk delete
* Advanced filters
* Photo upload
* Parent Portal
* QR codes
* ID card printing

---

# 28. Dashboard

The Dashboard has been implemented as a major application surface.

It is intended to provide:

* Student statistics
* Teacher statistics
* Class statistics
* Subject statistics
* Attendance information
* Student growth
* Students by class
* Gender distribution
* Recent admissions
* Notifications
* Quick actions

The Dashboard is connected to backend data rather than being designed solely around static placeholders.

---

# 29. School Profile

**Status: v1.0 FROZEN**

Architecture:

```text
SchoolProfileForm
│
├── SchoolInfoCard
├── ContactInfoCard
├── AddressCard
└── InstitutionIdentityCard
        │
        ↓
school.service.ts
        │
        ↓
School API
```

Backend:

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

Completed capabilities include:

* Load existing data
* Save/update
* Unsaved changes detection
* Loading states
* Form state
* Reusable hook
* Frontend service layer
* API layer
* Layered backend
* Component architecture

---

# 30. Academic Years

**Status: FUNCTIONALLY COMPLETE**

Completed backend capabilities:

* Get Academic Years
* Create Academic Year
* Update Academic Year
* Archive Academic Year
* Restore Academic Year
* Set Current Academic Year
* Business rule validation
* Duplicate prevention
* Proper HTTP status codes
* Repository → Service → Controller architecture

Completed frontend capabilities:

* Academic Year Table
* Create Modal
* Edit Modal
* Validation
* Archive confirmation
* Restore confirmation
* Set Current confirmation
* Automatic refresh
* Error handling
* Frontend service
* Frontend API layer

---

# 31. Terms

**Status: FOUNDATION / CRUD COMPLETE**

The Terms module follows the Academic Years pattern.

Implemented areas include:

* Frontend API
* Frontend Service
* Term Form
* Term Modal
* Term Table
* Term Toolbar
* Term Page
* Edit Term
* Archive Term
* Restore Term
* Set Current Term

The module observes the defined academic-year/term business rules.

---

# 32. Standard Module Architecture

Every major CRUD module should follow the established pattern.

## Backend

```text
Route
  ↓
Controller
  ↓
Service
  ↓
Repository
  ↓
PostgreSQL
```

## Frontend

```text
Page
  ↓
Feature Components
  ↓
Service
  ↓
API
  ↓
Backend
```

Feature-specific components should remain separate from reusable UI components.

Example:

```text
components/
├── ui/
│   ├── Button
│   ├── Card
│   ├── Table
│   ├── Modal
│   ├── Badge
│   └── Alert
│
└── academic-years/
    ├── AcademicYearPage
    ├── AcademicYearToolbar
    ├── AcademicYearTable
    ├── AcademicYearModal
    └── AcademicYearForm
```

---

# 33. Module Lifecycle

Every major module follows:

```text
Planning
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
Documentation
   ↓
Next Module
```

A frozen module should not continuously receive new features while development is progressing elsewhere.

After freeze, changes are limited to:

* bug fixes;
* security fixes;
* critical performance improvements; and
* formally approved architectural changes.

---

# 34. Premium Polish Strategy

The project intentionally separates functional completion from premium UI refinement.

The dedicated polish phase will improve reusable components and propagate improvements throughout the system.

Priority reusable components include:

* StatCard
* Table
* Button
* DataTable
* PageHeader
* ActionMenu
* StatusBadge
* DateFormatter
* DeleteDialog
* SearchBar
* FilterPanel

The goal is to improve the reusable component once rather than repeatedly redesigning individual pages.

---

# 35. Deferred Features

Features intentionally deferred until later versions/phases include:

* advanced exports;
* bulk operations;
* student photo management;
* parent portal;
* QR codes;
* ID cards;
* mobile application;
* WhatsApp integration;
* AI insights;
* custom report builder;
* advanced analytics;
* automatic backups;
* broader commercial multi-school functionality.

Deferral does not mean abandonment.

It means these capabilities should not interrupt the current core implementation roadmap.

---

# 36. Architectural Decision: Multi-School Readiness

The system should be designed so institutional records can ultimately be scoped to a school.

The conceptual pattern is:

```text
school_id
```

on appropriate entities.

Version 1 may operate with a single active school while retaining an architecture that does not fundamentally prevent future multi-school support.

---

# 37. Architectural Decision: Active Academic Context

The system uses the concept of an active academic year and active term.

This reduces unnecessary user selection and helps prevent users from accidentally entering records against the wrong academic period.

Only authorized administrators should be able to change the active academic context.

---

# 38. Architectural Decision: No Hard-Coded Academic Structure

The system must not assume that every school has the same:

* levels;
* classes;
* streams;
* subjects;
* academic terms; or
* subject offerings.

The configuration should be data-driven.

This allows the system to support:

* KG schools;
* primary schools;
* JHS;
* SHS;
* combined basic schools;
* schools with streams;
* schools without streams;
* schools with different subject structures.

---

# 39. Architectural Decision: Subject Allocation

Teacher assignment is not modelled as:

```text
Teacher → Class
```

Instead:

```text
Teacher
   +
Subject
   +
Class / Stream
   +
Academic Year
```

This accurately reflects real school operations and provides a foundation for:

* timetable scheduling;
* teacher workload;
* result entry permissions;
* subject reporting; and
* teacher performance analysis.

---

# 40. Architectural Decision: Enrollment

The Student record must not be used as the sole representation of academic placement.

Enrollment preserves academic history.

This is essential for:

* promotion;
* repetition;
* transfers;
* withdrawals;
* graduation;
* historical reports;
* attendance;
* results; and
* academic analytics.

---

# 41. Documentation Policy

Documentation is now a formal part of the project lifecycle.

It is not an afterthought.

At every major milestone, documentation must be reviewed and updated before proceeding to the next significant phase.

Major milestone documentation should record:

* completed work;
* architectural decisions;
* database changes;
* business rules;
* module status;
* testing status;
* known gaps;
* deferred features;
* next steps; and
* relevant architectural changes.

---

# 42. Documentation Directory

Official milestone documentation is maintained under:

```text
docs/
└── milestones/
```

Current documents:

```text
Document-1-Project-Foundation-and-Current-State.md

Document-2-Master-System-Architecture-and-Domain-Blueprint.md
```

Future major milestones should produce additional controlled records in this directory where appropriate.

---

# 43. Source Code Documentation Policy

The formal project documents will **not duplicate the complete source code**.

The GitHub repository remains the implementation source of truth.

Documentation describes:

* what the software does;
* why it is structured that way;
* how major domains relate;
* what has been completed;
* what decisions have been made; and
* what remains to be built.

The repository contains the actual implementation.

This prevents documentation from becoming a second, outdated copy of the codebase.

---

# 44. Current Development Position

The project has moved beyond the initial "Student Management System" concept.

It is now being developed as a broader School Management System with a domain-driven foundation.

The current progression is:

```text
Student Module
     ↓
Dashboard
     ↓
School Profile
     ↓
Academic Years
     ↓
Terms
     ↓
Academic Levels
     ↓
Classes
     ↓
Streams
     ↓
Subjects
     ↓
Teachers
     ↓
Subject Allocations
     ↓
Enrollment
     ↓
Academic Operations
```

This order may be adjusted when implementation dependencies require it.

---

# 45. Immediate Next Development Direction

With the documentation baseline established, development can continue without reopening the entire architectural discussion.

The next major area is the remaining **Academic Structure** foundation.

The expected sequence is:

1. Academic Levels
2. Classes
3. Streams / Arms
4. Subjects
5. Teachers
6. Subject Allocations
7. Enrollment

Each module will be:

```text
Designed
→ Built
→ Tested
→ Frozen
→ Documented
```

before moving to the next major milestone.

---

# 46. Final Architectural Principle

The project is being built around a simple principle:

> **Design the school that the software needs to represent before designing the pages that users need to click.**

Students are not the entire school.

Classes are not merely labels.

Teachers are not permanently attached to one class.

Subjects are not teachers.

Academic years cannot be ignored.

Historical enrollment must not be overwritten.

Users are not the same thing as people in the school domain.

And transactional records must preserve their academic context.

The architecture therefore prioritizes **relationships, history, configuration, reuse, and scalability** over short-term convenience.

---

# 47. Document Status

**Document 2 Status: ACTIVE**

This document is the current architectural baseline for the School Management System.

Future architectural changes must be deliberate and documented.

Superseded decisions should not remain ambiguous with current decisions.

Where implementation differs from the architectural blueprint, the difference must be recorded and resolved through the milestone documentation process.

**End of Document 2**
