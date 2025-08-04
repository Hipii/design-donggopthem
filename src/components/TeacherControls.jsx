// src/components/TeacherControls.jsx
import React from "react";

// Component này chỉ chịu trách nhiệm cho khu vực điều khiển của giảng viên.
// Nó nhận trạng thái và các hàm xử lý từ component cha (App.jsx) qua props.
function TeacherControls({ isSessionActive, onStart, onStop }) {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        padding: "30px",
        backgroundColor: "#b0e6ea",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        border: "1px solid #fffcfcff",
      }}
    >
      <h2 style={{
        color: "#2c3e50",
        fontSize: "1.5rem",
        fontWeight: "600",
        marginBottom: "10px",
      }}>
        Bảng điều khiển Giảng viên 🚀
      </h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <button
          onClick={onStart}
          disabled={isSessionActive}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
            backgroundColor: isSessionActive ? "#bdc3c7" : "#abe9e4ff",
            color: "#fff",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            transition: "background 0.3s ease, transform 0.2s ease",
            opacity: isSessionActive ? 0.7 : 1,
          }}
        >
          Bắt đầu Điểm danh
        </button>
        <button
          onClick={onStop}
          disabled={!isSessionActive}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
            backgroundColor: !isSessionActive ? "#bdc3c7" : "#e74c3c",
            color: "#fff",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            transition: "background 0.3s ease, transform 0.2s ease",
            opacity: !isSessionActive ? 0.7 : 1,
          }}
        >
          Kết thúc Điểm danh
        </button>
      </div>
      <p style={{
        marginTop: "10px",
        fontSize: "16px",
        color: "#555",
      }}>
        Trạng thái Phiên:
        <span
          style={{
            color: isSessionActive ? "#6cd698ff" : "#e74c3c",
            fontWeight: "bold",
            marginLeft: "8px",
          }}
        >
          {isSessionActive ? "ĐANG MỞ" : "ĐANG ĐÓNG"}
        </span>
      </p>
    </section>
  );
}

export default TeacherControls;
