# Student Scoreboard — React + Vite

Lab Assignment 3 | Web Development II

## Setup & Run

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── main.jsx               # App entry point
├── App.jsx                # Root component — holds all state
├── App.css
├── index.css
├── components/
│   ├── Header.jsx         # App title & subtitle
│   ├── StudentTable.jsx   # Table wrapper (sorted by score)
│   ├── StudentRow.jsx     # Individual student row (reusable)
│   └── AddStudentForm.jsx # Add new student form
└── styles/
    ├── Header.css
    ├── StudentTable.css
    ├── StudentRow.css
    └── AddStudentForm.css
```

## Features
- View all students sorted by score
- Edit scores inline — UI updates live
- Pass (≥40) / Fail (<40) badge with color coding
- Add new students with validation
- Delete students
- Stats bar: total, passed, failed, class average
