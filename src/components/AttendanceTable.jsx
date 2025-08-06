// src/components/AttendanceTable.jsx
import React from "react";

function AttendanceTable({ attendance }) {
  return (
    <section
      style={{
        width: "100%",
        maxWidth: "300px",
        minWidth: "600px",
        margin: "0 auto",
        padding: "20px",
        backgroundColor: "#b0e6eaff", // Nền của toàn bộ bảng đã được thay đổi
        borderRadius: "12px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#1b1a1aff",
          fontSize: "1.8rem",
          fontWeight: "600",
        }}
      >
        Bảng Điểm danh Trực tiếp ⏱️
      </h2>
      <table
        style={{
          overflowX: "auto",
          borderRadius: "8px",
          minWidth: "500px",
          boxSizing: "border-box",
          width: "100%",
          borderCollapse: "collapse",
          overflow: "hidden",
        }}
      >
        <thead style={{ backgroundColor: "#28b9b9ff", color: "#fff" }}> {/* Nền tiêu đề bảng đã được thay đổi */}
          <tr>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>MSSV</th>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Họ và Tên</th>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((student, index) => (
            <tr
              key={student.student_id}
              style={{
                backgroundColor: index % 2 === 0 ? "#b0e6eaff" : "#b0e6eaff", // Nền các dòng đã được thay đổi
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <td style={{ padding: "12px 15px" }}>{student.student_id}</td>
              <td style={{ padding: "12px 15px" }}>{student.full_name}</td>
              <td
                style={{
                  padding: "12px 15px",
                  fontWeight: "bold",
                  color: student.status === "Có mặt" ? "#14e86cff" : "#e74c3c",
                }}
              >
                {student.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default AttendanceTable;