function StudentRow({ student, onScoreChange, onDelete }) {
  const isPass = student.score >= 40;

  function handleChange(e) {
    onScoreChange(student.id, Number(e.target.value));
  }

  return (
    <tr>
      <td>{student.name}</td>

      <td>
        <input
          type="number"
          value={student.score}
          onChange={handleChange}
        />
      </td>

      <td style={{ color: isPass ? "green" : "red" }}>
        {isPass ? "Pass" : "Fail"}
      </td>

      <td>
        <button onClick={() => onDelete(student.id)}>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;