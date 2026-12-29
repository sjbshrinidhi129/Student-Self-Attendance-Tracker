import { useState } from "react";

function Subjects() {
  const [subjects, setSubjects] = useState(() => {
    return JSON.parse(localStorage.getItem("subjects") || "[]");
  });
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const saveSubjects = (updated) => {
    setSubjects(updated);
    localStorage.setItem("subjects", JSON.stringify(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) return;

    const subject = { name: name.trim(), code: code.trim() };
    const updated = [...subjects];

    if (editIndex === null) {
      updated.push(subject);
    } else {
      updated[editIndex] = subject;
    }

    saveSubjects(updated);
    setName("");
    setCode("");
    setEditIndex(null);
  };

  const handleEdit = (index) => {
    setName(subjects[index].name);
    setCode(subjects[index].code);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    if (!window.confirm("Delete this subject?")) return;

    saveSubjects(subjects.filter((_, i) => i !== index));
    setName("");
    setCode("");
    setEditIndex(null);
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <h2>My Subjects</h2>
          <p>Add and manage your semester subjects.</p>
        </div>
      </header>

      <section className="subjects-panel">
        <h3>{editIndex === null ? "Add Subject" : "Edit Subject"}</h3>

        <form className="subjects-form" onSubmit={handleSubmit}>
          <input
            placeholder="Subject name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            placeholder="Subject code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <button type="submit">
            {editIndex === null ? "Add Subject" : "Save Changes"}
          </button>

          {editIndex !== null && (
            <button
              type="button"
              onClick={() => {
                setName("");
                setCode("");
                setEditIndex(null);
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </section>

      <section className="subjects-panel">
        <h3>Subject List</h3>

        {subjects.length === 0 ? (
          <p>No subjects added yet.</p>
        ) : (
          subjects.map((subject, index) => (
            <div className="subject-row" key={index}>
              <div>
                <strong>{subject.name}</strong>
                <p>{subject.code}</p>
              </div>
              <div className="subject-actions">
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default Subjects;