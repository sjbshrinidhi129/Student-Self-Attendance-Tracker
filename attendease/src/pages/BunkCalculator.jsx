import React, { useState } from "react";

function BunkCalculator() {
  const subjects = JSON.parse(
    localStorage.getItem("subjects") || "[]"
  );

  const records = JSON.parse(
    localStorage.getItem("attendanceRecords") || "[]"
  );

  const [selectedCode, setSelectedCode] = useState("");
  const [target, setTarget] = useState("75");

  const subject = subjects.find(
    (item) => String(item.code) === selectedCode
  );

  const subjectRecords = records.filter(
    (record) => String(record.code) === selectedCode
  );

  const present = subjectRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const absent = subjectRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const total = present + absent;
  const percentage = total > 0 ? (present / total) * 100 : 0;

  const targetPercent = Number(target);
  const validTarget =
    target !== "" && targetPercent > 0 && targetPercent <= 100;

  const meetsTarget =
    total > 0 && validTarget &&
    present * 100 >= targetPercent * total;

  const canBunk = meetsTarget
    ? Math.floor((present * 100 - targetPercent * total) / targetPercent)
    : 0;

  const needed = validTarget && total > 0 && !meetsTarget
    ? targetPercent === 100
      ? null
      : Math.ceil(
          (targetPercent * total - present * 100) /
          (100 - targetPercent)
        )
    : 0;

  return (
    <main className="dashboard">
      <div className="topbar">
        <h2 style={{ color: "#1e293b", margin: "0 0 8px" }}>
          Bunk Calculator
        </h2>
        <p>Check how many classes you can miss.</p>
      </div>

      <section className="subjects-panel">
        <h2>Calculate Attendance</h2>

        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="bunk-subject">Select Subject</label>
          <br />
          <select
            id="bunk-subject"
            value={selectedCode}
            onChange={(e) => setSelectedCode(e.target.value)}
            style={{ padding: "10px", marginTop: "8px", width: "100%" }}
          >
            <option value="">Choose a subject</option>
            {subjects.map((item) => (
              <option key={item.code} value={String(item.code)}>
                {item.name} ({item.code})
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="bunk-target">Required Attendance (%)</label>
          <br />
          <input
            id="bunk-target"
            type="number"
            min="1"
            max="100"
            step="1"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            style={{ padding: "10px", marginTop: "8px" }}
          />
          {!validTarget && (
            <p style={{ color: "#dc2626" }}>
              Enter a target greater than 0 and up to 100.
            </p>
          )}
        </div>

        {!subject ? (
          <p>Select a subject to see the calculation.</p>
        ) : total === 0 ? (
          <p>No attendance records for this subject yet.</p>
        ) : (
          <>
            <h3>{subject.name} — Results</h3>

            <div className="subject-row">
              <span>Total Classes</span>
              <strong>{total}</strong>
            </div>
            <div className="subject-row">
              <span>Present</span>
              <strong style={{ color: "#15803d" }}>{present}</strong>
            </div>
            <div className="subject-row">
              <span>Absent</span>
              <strong style={{ color: "#dc2626" }}>{absent}</strong>
            </div>
            <div className="subject-row">
              <span>Current Attendance</span>
              <strong>{percentage.toFixed(2)}%</strong>
            </div>

            {validTarget && (
              <div style={{ marginTop: "24px" }}>
                {meetsTarget ? (
                  <p style={{ color: "#15803d", fontWeight: 600 }}>
                    You can miss {canBunk} more{" "}
                    {canBunk === 1 ? "class" : "classes"} and stay at or
                    above {target}%.
                  </p>
                ) : needed === null ? (
                  <p style={{ color: "#dc2626" }}>
                    You cannot reach 100% by attending future classes
                    alone because you already have an absence.
                  </p>
                ) : (
                  <p style={{ color: "#dc2626", fontWeight: 600 }}>
                    Attend the next {needed}{" "}
                    {needed === 1 ? "class" : "classes"} without an
                    absence to reach {target}%.
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default BunkCalculator;