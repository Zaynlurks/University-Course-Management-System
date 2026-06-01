# EduSphere | University Course Management System

A React-based minimalist academic administration portal designed as a high-quality student assignment project. It features multi-page client-side routing, global state synchronization, local storage data persistence, robust CRUD features, real-time input validations, and clean bordered light-themed styling.

---

## 🚀 Key Features

* **Multi-Page Client-Side Routing**: Implemented using `react-router-dom` to support:
  * `/` — Dashboard (Metrics grid & Department distributions)
  * `/students` — Student Directory (Collapsible inline registration & Search)
  * `/courses` — Course Catalog (Collapsible inline course launches & Search)
  * `/enroll` — Course Enrollment workbench (Student-Course mapping with duplicate alerts)
  * `/enrollments` — Master Enrollment Registry (Filterable registries table & Unenroll tools)
  * `/student/:id` — Specific Student Academic Profile & Timeline
* **Context API & Storage Persistence**: Exposes master state hooks globally and automates silent synchronizations with the browser's `localStorage` (`ucms_students_v2`, `ucms_courses_v2`, `ucms_enrollments_v2`).
* **Pakistani Initial Seeding**: Fresh installations are pre-populated with realistic Pakistani academic data:
  * **Students**: Ali Raza, Abdullah Khan, Shahmir Hassan, and Saad Ahmed.
  * **Course Instructors**: Dr. Hussain Malik, Prof. Zain Ul Abideen, Dr. Asma Khan, and Prof. Tariq Ahmed.
* **Cascading Delete Logic**: Deleting students or course catalog entries automatically sweeps and purges all corresponding entries from active enrollment tables, preventing orphaned logs.
* **Pre-submit Conflict Detection**: Selecting a student and course in the enrollment portal runs instant comparisons, rendering warnings (Bootstrap `#f8d7da` danger alert bands) and disabling the enrollment button if the mapping already exists.
* **Input Validations**:
  * *Students*: Validates email structure; blocks duplicate Roll Numbers; requires minimum length names.
  * *Courses*: Restricts academic credits between `1` and `6`; enforces unique Course Codes; requires detailed descriptions.

---

## 📁 Workspace Directory

```bash
Assignement 3/
├── public/
│   └── favicon.svg         # Tab browser icon
├── src/
│   ├── assets/             # Vector icons & logos
│   ├── components/         # Reusable layouts
│   │   ├── Navbar.jsx          # Top horizontal header with active tags
│   │   ├── StudentCard.jsx     # Bordered light card layout for student demographics
│   │   ├── CourseCard.jsx      # Catalog module details & catalog delete controls
│   │   └── EnrollmentTable.jsx # Custombordered database search table
│   ├── context/
│   │   └── CourseContext.jsx   # Context state provider & storage cascades
│   ├── pages/              # Primary route entry points
│   │   ├── Home.jsx            # Stats cards & full-width Department Allocations
│   │   ├── Students.jsx        # Registration form & undergraduate grid
│   │   ├── Courses.jsx         # Course curation & curriculum lists
│   │   ├── Enroll.jsx          # Registration portal & conflict warnings
│   │   ├── Enrollments.jsx     # Master database counts & table view
│   │   └── StudentDetail.jsx   # Specific demographic logs & registered courses
│   ├── App.jsx             # Route definitions & container layouts
│   ├── index.css           # Global light-theme CSS tokens & styling variables
│   └── main.jsx            # ReactDOM bundle wrap & entry context
├── index.html              # Outfit & Plus Jakarta Google Fonts imports
├── package.json            # Vite, React 19, Lucide React, and React Router dependencies
└── vite.config.js          # Client bundler configuration
```

---

## 💻 Running the Portal Locally

Ensure you have [Node.js](https://nodejs.org/) installed, then execute:

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

### 3. Production Compilation Check
```bash
npm run build
```
Generates static assets successfully under `/dist` in a compressed format.
