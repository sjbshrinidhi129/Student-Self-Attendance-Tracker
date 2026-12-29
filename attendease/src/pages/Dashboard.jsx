import {
  BookOpen,
  CalendarCheck,
  Clock,
  TrendingUp,
  Plus,
  AlertTriangle
} from "lucide-react";

const subjects = [
  { name: "Data Structures", code: "DSA", attended: 35, total: 40, color: "#6366f1" },
  { name: "Mathematics", code: "MAT", attended: 38, total: 42, color: "#10b981" },
  { name: "Operating Systems", code: "OS", attended: 30, total: 38, color: "#f59e0b" },
  { name: "Database Management", code: "DBMS", attended: 36, total: 40, color: "#ec4899" }
];

const todayClasses = [
  { time: "09:00 AM", subject: "Data Structures", room: "Room 301" },
  { time: "10:00 AM", subject: "Mathematics", room: "Room 204" },
  { time: "11:00 AM", subject: "Database Management", room: "Lab 2" },
  { time: "01:00 PM", subject: "Operating Systems", room: "Room 305" }
];

export default function Dashboard({ setActivePage }) {
  const total = subjects.reduce((sum, s) => sum + s.total, 0);
  const attended = subjects.reduce((sum, s) => sum + s.attended, 0);
  const percentage = ((attended / total) * 100).toFixed(1);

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
          <h1>Hello, Shrinidhi! 👋</h1>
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
          <h2>{percentage}%</h2>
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

          {subjects.map((subject) => {
            const percent = (subject.attended / subject.total) * 100;

            return (
              <div className="subject-row" key={subject.code}>
                <div className="subject-info">
                  <div className="subject-avatar" style={{ background: subject.color }}>
                    {subject.code.slice(0, 2)}
                  </div>

                  <div>
                    <strong>{subject.name}</strong>
                    <small>{subject.attended}/{subject.total} classes attended</small>
                  </div>
                </div>

                <div className="subject-progress">
                  <strong>{percent.toFixed(1)}%</strong>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percent}%`,
                        background: percent < 85 ? "#f59e0b" : "#10b981"
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Today's Timetable</h3>
              <p>Your scheduled classes</p>
            </div>
            <CalendarCheck size={21} />
          </div>

          {todayClasses.map((item, index) => (
            <div className="class-row" key={index}>
              <div className="class-time">{item.time}</div>
              <div>
                <strong>{item.subject}</strong>
                <small>{item.room}</small>
              </div>
            </div>
          ))}

          <button
  className="add-class-button"
  onClick={() => setActivePage("Attendance")}
>
  <Plus size={17} /> Add Extra Class
</button>
        </section>

      </div>

      <div className="notice">
        <AlertTriangle size={20} />
        <div>
          <strong>Attendance Reminder</strong>
          <p>
            Your Operating Systems attendance is below 85%.
            Try to attend upcoming classes regularly.
          </p>
        </div>
      </div>

    </main>
  );
}