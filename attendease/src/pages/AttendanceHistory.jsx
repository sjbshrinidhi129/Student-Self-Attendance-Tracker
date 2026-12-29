import React from "react";

function AttendanceHistory() {
  const records = JSON.parse(
    localStorage.getItem("attendanceRecords") || "[]"
  );

  const sortedRecords = [...records].reverse();

  return (
    <main className="dashboard">
      <div className="topbar">
        <h2 style={{ color: "#1e293b", margin: "0 0 8px" }}>
          Attendance History
        </h2>
        <p>Review your saved attendance by date and subject.</p>
      </div>

      <section className="subjects-panel">
        <h2 style={{ textAlign: "center", color: "#1e293b" }}>
          Saved Records
        </h2>

        {sortedRecords.length === 0 ? (
          <p>No attendance records saved yet.</p>
        ) : (
          sortedRecords.map((record, index) => (
            <div className="subject-row" key={index}>
              <div>
                <strong>
                  {record.name} ({record.code})
                </strong>
                <div>{record.date}</div>
              </div>

              <strong
                style={{
                  color:
                    record.status === "Present"
                      ? "#15803d"
                      : "#dc2626",
                }}
              >
                {record.status}
              </strong>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default AttendanceHistory;