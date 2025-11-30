import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EmployeeProfile() {
  const navigate = useNavigate();

  // Mock employee data
  const [employee] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    employeeId: "EMP001",
    department: "Computer Science",
    role: "Employee"
  });

  return (
    <div style={{ padding: "30px", minHeight: "100vh", fontFamily: "Arial, sans-serif", background: "#eef2ff" }}>
      <button onClick={() => navigate("/dashboard")} style={backBtnStyle}>
        &larr; Back to Dashboard
      </button>

      <h1 style={{ marginBottom: "25px" }}>My Profile</h1>

      <div style={{
        maxWidth: "500px",
        margin: "0 auto",
        padding: "25px",
        borderRadius: "15px",
        background: "white",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
      }}>
        <div style={rowStyle}>
          <span style={labelStyle}>Name:</span>
          <span>{employee.name}</span>
        </div>
        <div style={rowStyle}>
          <span style={labelStyle}>Email:</span>
          <span>{employee.email}</span>
        </div>
        <div style={rowStyle}>
          <span style={labelStyle}>Employee ID:</span>
          <span>{employee.employeeId}</span>
        </div>
        <div style={rowStyle}>
          <span style={labelStyle}>Department:</span>
          <span>{employee.department}</span>
        </div>
        <div style={rowStyle}>
          <span style={labelStyle}>Role:</span>
          <span>{employee.role}</span>
        </div>
      </div>
    </div>
  );
}

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "15px",
  fontSize: "16px"
};

const labelStyle = {
  fontWeight: "bold",
  color: "#333"
};

const backBtnStyle = {
  padding: "8px 15px",
  marginBottom: "20px",
  border: "none",
  borderRadius: "8px",
  background: "#4a6cff",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold"
};