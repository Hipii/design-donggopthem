// src/components/StudentListTable.jsx
import React, { useState } from "react";

function StudentListTable({ students }) {
  const [filter, setFilter] = useState("");

  const filteredStudents = students.filter(
    (student) =>
      student.student_id.toLowerCase().includes(filter.toLowerCase()) ||
      student.full_name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section
      style={{
        width: "100%",
        maxWidth: "800px",
        margin: "0 auto",
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#2c3e50",
          fontSize: "1.8rem",
          fontWeight: "600",
        }}
      >
        Danh sách Sinh viên 👨‍🎓
      </h2>

      {/* Input để lọc */}
      <input
        type="text"
        placeholder="Tìm kiếm theo MSSV hoặc Tên..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 15px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "20px",
          outline: "none",
        }}
      />

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <thead style={{ backgroundColor: "#3498db", color: "#fff" }}>
          <tr>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>MSSV</th>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Họ và Tên</th>
            <th style={{ padding: "12px 15px", textAlign: "left" }}>Địa chỉ MAC</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, index) => (
              <tr
                key={student.student_id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                  borderBottom: "1px solid #e0e0e0",
                }}
              >
                <td style={{ padding: "12px 15px" }}>{student.student_id}</td>
                <td style={{ padding: "12px 15px" }}>{student.full_name}</td>
                <td style={{ padding: "12px 15px" }}>
                  {student.mac_address || (
                    <span style={{ color: "#e74c3c", fontWeight: "bold" }}>
                      Chưa đăng ký
                    </span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: "center", padding: "20px", color: "#999" }}>
                Không tìm thấy sinh viên nào.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}

export default StudentListTable;