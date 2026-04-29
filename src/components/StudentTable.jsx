import StudentRow from "./StudentRow";

function StudentTable({ students, onScoreChange, onDelete }) {
  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => {
            return (
              <StudentRow
                key={s.id}
                student={s}
                onScoreChange={onScoreChange}
                onDelete={onDelete}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;