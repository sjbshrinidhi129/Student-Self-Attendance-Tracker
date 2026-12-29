import {
  BookOpen,
  CalendarCheck,
  Clock,
  TrendingUp,
  Plus
} from "lucide-react";

export default function Dashboard({ setActivePage }) {
  const savedSubjects = JSON.parse(
    localStorage.getItem("subjects") || "[]"
  );

  const colors = ["#6366f1", "#10b981", "#f59e0b", "#ec4899"];

   const records = JSON.parse(
    localStorage.getItem("attendanceRecords") || "[]"
  );

  const subjects = savedSubjects.map((subject, index) => {
    const classes = records.filter((r) => r.code === subject.code);

    return {
      ...subject,
      attended: classes.filter((r) => r.status === "Present").length,
      total: classes.length,
      color: colors[index % colors.length]
    };
  });
  const total = subjects.reduce((sum, s) => sum + s.total, 0);
  const attended = subjects.reduce((sum, s) => sum + s.attended, 0);
  const percentage = total > 0
    ? ((attended / total) * 100).toFixed(1)
    : null;

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <h2>Dashboard</h2>
          <p>Welcome back! Here's your attendance overview.</p>
        </div>

        <div className="today-date">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          })}
        </div>
      </header>

      <section className="welcome-banner">
        <div>
          <span className="welcome-label">STUDENT OVERVIEW</span>
          <h1>Welcome back! 👋</h1>
          <p>Keep track of your classes and stay on top of your attendance.</p>

          <button
            className="banner-button"
            onClick={() => setActivePage("Attendance")}
          >
            <CalendarCheck size={17} /> Manage Attendance
          </button>
        </div>

        <div className="banner-icon">
          <BookOpen size={85} />
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple"><BookOpen /></div>
          <p>Total Classes</p>
          <h2>{total}</h2>
          <small>Across all subjects</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon green"><CalendarCheck /></div>
          <p>Classes Attended</p>
          <h2>{attended}</h2>
          <small>Successfully attended</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange"><Clock /></div>
          <p>Classes Missed</p>
          <h2>{total - attended}</h2>
          <small>Absences recorded</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><TrendingUp /></div>
          <p>Overall Attendance</p>
          <h2>{percentage === null ? "—" : `${percentage}%`}</h2>
          <small>Target: 85%</small>
        </div>
      </section>

      <div className="content-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Subject-wise Attendance</h3>
              <p>Your attendance performance</p>
            </div>

            <button
              className="view-button"
              onClick={() => setActivePage("My Subjects")}
            >
              View All
            </button>
          </div>

          {subjects.length === 0 ? (
            <p>No subjects added yet. Go to My Subjects to add one.</p>
          ) : (
            subjects.map((subject) => {
              const percent = subject.total > 0
                ? (subject.attended / subject.total) * 100
                : null;

              return (
                <div className="subject-row" key={subject.code}>
                  <div className="subject-info">
                    <div
                      className="subject-avatar"
                      style={{ background: subject.color }}
                    >
                      {subject.code.slice(0, 2).toUpperCase()}
                    </div>

                    <div>
                      <strong>{subject.name}</strong>
                      <small>
                        {subject.attended}/{subject.total} classes attended
                      </small>
                    </div>
                  </div>

                  <div className="subject-progress">
                    <strong>
                      {percent === null ? "—" : `${percent.toFixed(1)}%`}
                    </strong>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${percent ?? 0}%`,
                          background: percent !== null && percent < 85
                            ? "#f59e0b"
                            : "#10b981"
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Today's Timetable</h3>
              <p>Your scheduled classes</p>
            </div>
            <CalendarCheck size={21} />
          </div>

          <p>No timetable added yet.</p>

          <button
            className="add-class-button"
            onClick={() => setActivePage("My Timetable")}
          >
            <Plus size={17} /> Set Up Timetable
          </button>
        </section>
      </div>
    </main>
  );
}