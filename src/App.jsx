import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

// initial data (just sample students)
const initialStudents = [
  { id: 1, name: "Aarav Sharma", score: 87 },
  { id: 2, name: "Priya Mehta", score: 34 },
  { id: 3, name: "Rohan Singh", score: 61 },
  { id: 4, name: "Sneha Kapoor", score: 45 },
  { id: 5, name: "Yash Patel", score: 22 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [nextId, setNextId] = useState(initialStudents.length + 1);

  let passCount = students.filter((s) => s.score >= 40).length;
  let failCount = students.length - passCount;

  let avg = 0;
  if (students.length > 0) {
    let total = students.reduce((sum, s) => {
      return sum + s.score;
    }, 0);
    avg = Math.round(total / students.length);
  }

  function handleScoreChange(id, newScore) {
    const updated = students.map((s) => {
      if (s.id === id) {
        return { ...s, score: newScore };
      } else {
        return s;
      }
    });

    setStudents(updated);
  }

  function handleDelete(id) {
    const filtered = students.filter((s) => s.id !== id);
    setStudents(filtered);
  }

  function handleAdd(data) {
    const newStudent = {
      id: nextId,
      name: data.name,
      score: data.score,
    };

    setStudents([...students, newStudent]);
    setNextId(nextId + 1);
  }

  return (
    <div className="app">
      <Header />

      <main className="main">
        {/* stats section */}
        <div className="stats-bar">
          <div className="stat">
            <span className="stat-label">Total Students</span>
            <span className="stat-value total">{students.length}</span>
          </div>

          <div className="stat">
            <span className="stat-label">Passed (≥ 40)</span>
            <span className="stat-value pass">{passCount}</span>
          </div>

          <div className="stat">
            <span className="stat-label">Failed (&lt; 40)</span>
            <span className="stat-value fail">{failCount}</span>
          </div>

          <div className="stat">
            <span className="stat-label">Class Average</span>
            <span className="stat-value avg">{avg}</span>
          </div>
        </div>

        <StudentTable
          students={students}
          onScoreChange={handleScoreChange}
          onDelete={handleDelete}
        />

        <AddStudentForm onAdd={handleAdd} />
      </main>
    </div>
  );
}

export default App;