// src/components/SessionReport.jsx
import React from "react";

function SessionReport({ report }) {
  if (!report) {
    return null;
  }

  const presentStudents = report.filter((s) => s.status === "Có mặt");
  const absentStudents = report.filter((s) => s.status === "Vắng mặt");

  return (
    <section
      className="session-report"
      style={{
        width: "100%",
        maxWidth: "900px",
        margin: "0 auto",
        padding: "32px",
        borderRadius: "16px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
        background: "#ffffff",
        border: "1px solid #e0e0e0",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "32px",
          color: "#2c3e50",
          fontSize: "2rem",
          fontWeight: "600",
        }}
      >
        Kết quả điểm danh cuối cùng 📋
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {/* Danh sách sinh viên Có mặt */}
        <div
          style={{
            padding: "24px",
            backgroundColor: "#e6f5e9", // Nền xanh bạc hà nhạt
            borderRadius: "12px",
            border: "1px solid #b7e0c4", // Viền xanh bạc hà
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <h4
            style={{
              color: "#1b7a44", // Màu xanh bạc hà đậm
              marginBottom: "16px",
              fontWeight: "600",
              fontSize: "1.25rem",
            }}
          >
            Sinh viên Có mặt ({presentStudents.length}) 🎉
          </h4>
          <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
            {presentStudents.map((student, index) => (
              <li
                key={student.student_id}
                style={{
                  padding: "12px 16px",
                  marginBottom: "8px",
                  borderRadius: "8px",
                  background: index % 2 === 0 ? "#eef8f1" : "#dff0e4", // Sọc ngựa vằn màu xanh bạc hà
                  transition: "transform 0.2s ease-in-out",
                  cursor: "default",
                }}
              >
                <span style={{ fontWeight: "500", color: "#2c3e50" }}>
                  {student.student_id}
                </span>{" "}
                - {student.full_name}
              </li>
            ))}
          </ul>
        </div>

        {/* Danh sách sinh viên Vắng mặt */}
        <div
          style={{
            padding: "24px",
            backgroundColor: "#fbebeb", // Nền đỏ nhạt, hài hòa với xanh bạc hà
            borderRadius: "12px",
            border: "1px solid #f5d4d4", // Viền đỏ nhạt
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <h4
            style={{
              color: "#c0392b", // Màu đỏ đậm
              marginBottom: "16px",
              fontWeight: "600",
              fontSize: "1.25rem",
            }}
          >
            Sinh viên vắng mặt ({absentStudents.length}) 🚫
          </h4>
          <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
            {absentStudents.map((student, index) => (
              <li
                key={student.student_id}
                style={{
                  padding: "12px 16px",
                  marginBottom: "8px",
                  borderRadius: "8px",
                  background: index % 2 === 0 ? "#b0e6eaff" : "#b0e6eaff", // Sọc ngựa vằn màu đỏ nhạt
                  transition: "transform 0.2s ease-in-out",
                  cursor: "default",
                }}
              >
                <span style={{ fontWeight: "500", color: "#85e1e8ff" }}>
                  {student.student_id}
                </span>{" "}
                - {student.full_name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default SessionReport;