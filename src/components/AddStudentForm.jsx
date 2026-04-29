import { useState } from "react";

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "" || score === "") {
      alert("Please fill all fields");
      return;
    }

    onAdd({
      name: name,
      score: Number(score),
    });

    // clear fields
    setName("");
    setScore("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Student</h3>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddStudentForm;