// src/components/RegisterDeviceForm.jsx
import React from "react";

function RegisterDeviceForm({ onSubmit, studentIdInput, setStudentIdInput }) {
  return (
    <section
      style={{
        width: "100%",
        maxWidth: "400px",
        margin: "0 auto",
        padding: "32px",
        borderRadius: "12px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        background:  "#b0e6eaff",
        border: "1px solid #e0e0e0",
      }}
    >
      <h2 style={{
        textAlign: "center",
        marginBottom: "24px",
        color: "#2c3e50",
        fontSize: "1.5rem",
        fontWeight: "600",
      }}>
        Nhập MSSV để điểm danh ✍️
      </h2>
      <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <input
          type="text"
          placeholder="Nhập mã sinh viên của bạn"
          value={studentIdInput}
          onChange={(e) => setStudentIdInput(e.target.value)}
          style={{
            padding: "12px 16px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.06)",
            transition: "border-color 0.3s ease-in-out",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            borderRadius: "8px",
            background: "##b0e6eaff",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            fontWeight: "500",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            transition: "background 0.3s ease-in-out",
          }}
        >
          Điểm danh
        </button>
      </form>
    </section>
  );
}

export default RegisterDeviceForm;