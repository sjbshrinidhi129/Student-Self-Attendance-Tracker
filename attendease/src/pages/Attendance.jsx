import { useState } from "react";

export default function Attendance() {
  const subjects = JSON.parse(localStorage.getItem("subjects") || "[]");

  const [records, setRecords] = useState(() =>
    JSON.parse(localStorage.getItem("attendanceRecords") || "[]")
  );
  const [subjectCode, setSubjectCode] = useState("");
  const [message, setMessage] = useState("");
  const [pendingUndo, setPendingUndo] = useState(null);

  function saveRecords(updated) {
    localStorage.setItem("attendanceRecords", JSON.stringify(updated));
    setRecords(updated);
  }

  function markAttendance(status) {
    const subject = subjects.find((s) => s.code === subjectCode);
    if (!subject) return;

    saveRecords([
      ...records,
      {
        code: subject.code,
        name: subject.name,
        status,
        date: new Date().toLocaleDateString("en-CA"),
        timestamp: new Date().toISOString()
      }
    ]);

    setMessage(`Marked ${subject.name} as ${status}.`);
  }

  function confirmUndo() {
    if (pendingUndo === null) return;

    const record = records[pendingUndo];
    if (!record) {
      setPendingUndo(null);
      return;
    }

    saveRecords(records.filter((_, i) => i !== pendingUndo));
    setPendingUndo(null);
    setMessage(`Undid ${record.status} for ${record.name}.`);
  }

  return (
    <main className="dashboard">
      {pendingUndo !== null && (
        <div className="undo-overlay">
          <div
            className="undo-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="undo-title"
          >
            <h3 id="undo-title">Confirm undo</h3>
            <p>
              Remove the {records[pendingUndo]?.status} entry for{" "}
              {records[pendingUndo]?.name}?
            </p>
            <div className="undo-actions">
              <button type="button" onClick={() => setPendingUndo(null)}>
                Cancel
              </button>
              <button type="button" onClick={confirmUndo}>
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="topbar">
        <div>
          <h2>Manage Attendance</h2>
          <p>Record attendance or undo a mistaken entry.</p>
        </div>
      </header>

      <section className="subjects-panel">
        <h3>Mark Attendance</h3>

        {subjects.length === 0 ? (
          <p>Add a subject in My Subjects first.</p>
        ) : (
          <>
            <select
              aria-label="Select subject"
              value={subjectCode}
              onChange={(e) => {
                setSubjectCode(e.target.value);
                setMessage("");
              }}
            >
              <option value="">Select a subject</option>
              {subjects.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>

            <div className="subject-actions">
              <button
                disabled={!subjectCode}
                onClick={() => markAttendance("Present")}
              >
                Present
              </button>
              <button
                disabled={!subjectCode}
                onClick={() => markAttendance("Absent")}
              >
                Absent
              </button>
            </div>
          </>
        )}

        <p role="status">{message}</p>
      </section>

      <section className="subjects-panel">
        <h3>Saved Attendance</h3>

        {records.length === 0 ? (
          <p>No attendance recorded yet.</p>
        ) : (
          records
            .map((record, index) => ({ record, index }))
            .reverse()
            .map(({ record, index }) => (
              <div className="subject-row" key={index}>
                <div>
                  <strong>{record.name} — {record.status}</strong>
                  <p>{record.date}</p>
                </div>
                <div className="subject-actions">
                  <button
                    type="button"
                    onClick={() => setPendingUndo(index)}
                  >
                    Undo
                  </button>
                </div>
              </div>
            ))
        )}
      </section>
    </main>
  );
}