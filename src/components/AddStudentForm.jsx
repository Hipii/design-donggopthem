// src/components/AddStudentForm.jsx
import React from "react";

function AddStudentForm({
  onSubmit,
  newStudentId,
  setNewStudentId,
  newStudentName,
  setNewStudentName,
}) {
  return (
    <section
      style={{
        padding: "30px",
        backgroundColor: "#b0e6eaff", 
        borderRadius: "12px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#28b9b9ff", 
          fontSize: "1.8rem",
          fontWeight: "700",
          textShadow: "0 0 8px rgba(0,255,183,0.5)",
        }}
      >
        Thêm sinh viên mới ➕
      </h2>
      <form
        onSubmit={onSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <input
          type="text"
          placeholder="Nhập MSSV mới"
          value={newStudentId}
          onChange={(e) => setNewStudentId(e.target.value)}
          style={{
            padding: "12px 15px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #6ee618ff",
            backgroundColor: "#ffffffff",
            color: "#fff",
            outline: "none",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.2)",
            transition: "border-color 0.3s ease-in-out",
          }}
        />
        <input
          type="text"
          placeholder="Nhập Họ và Tên"
          value={newStudentName}
          onChange={(e) => setNewStudentName(e.target.value)}
          style={{
            padding: "12px 15px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #6ee618ff",
            backgroundColor: "#ffffffff",
            color: "#fff",
            outline: "none",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.2)",
            transition: "border-color 0.3s ease-in-out",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
            backgroundColor: "#abe9e4ff", // Màu xanh neon cho nút
            color: "#2c3e50",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            transition: "background 0.3s ease, transform 0.2s ease",
          }}
        >
          Thêm sinh viên
        </button>
      </form>
    </section>
  );
}

export default AddStudentForm;