// src/App.jsx
import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { SessionProvider } from "./contexts/SessionContext.jsx";
import TeacherPage from "./pages/TeacherPage";
import StudentPage from "./pages/StudentPage";

import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const apiUrl = "http://192.168.1.149:5000";

  return (
    <SessionProvider apiUrl={apiUrl} setMessage={setMessage}>
      <div className="App" style={{
        minHeight: "100vh",
        background: "#f0f2f5",
        padding: "20px",
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
      }}>
        <header className="App-header" style={{
          textAlign: "center",
          marginBottom: "40px",
          backgroundColor: "#fff",
          padding: "20px 0",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          borderRadius: "12px",
        }}>
          {/* Thanh điều hướng đẹp hơn */}
          <nav style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            fontSize: "18px",
          }}>
            <Link to="/teacher" style={{
              textDecoration: "none",
              color: "#3498db",
              fontWeight: "600",
              padding: "8px 16px",
              borderRadius: "8px",
              transition: "background 0.3s ease",
            }}>
              Trang Giảng viên
            </Link>
            <Link to="/student" style={{
              textDecoration: "none",
              color: "#3498db",
              fontWeight: "600",
              padding: "8px 16px",
              borderRadius: "8px",
              transition: "background 0.3s ease",
            }}>
              Trang Sinh viên
            </Link>
          </nav>
        </header>

        {/* Khu vực hiển thị nội dung trang */}
        <main style={{
          padding: "20px",
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}>
          <Routes>
            <Route
              path="/teacher"
              element={
                <TeacherPage
                  apiUrl={apiUrl}
                  message={message}
                  setMessage={setMessage}
                />
              }
            />
            <Route
              path="/student"
              element={
                <StudentPage
                  apiUrl={apiUrl}
                  message={message}
                  setMessage={setMessage}
                />
              }
            />
            {/* Route mặc định */}
            <Route
              path="/"
              element={
                <div style={{ textAlign: "center", padding: "40px 20px" }}>
                  <h2 style={{ color: "#2c3e50", fontSize: "2rem", marginBottom: "12px" }}>
                    Chào mừng đến với Hệ thống Điểm danh
                  </h2>
                  <p style={{ color: "#7f8c8d", fontSize: "1.1rem" }}>
                    Vui lòng chọn vai trò của bạn ở thanh điều hướng trên.
                  </p>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </SessionProvider>
  );
}

export default App;