import { useNavigate } from "react-router-dom";

export default function EmployeeDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "30px", minHeight: "100vh", fontFamily: "Arial, sans-serif", background: "#eef2ff" }}>
      <h1 style={{ marginBottom: "25px" }}>Employee Dashboard</h1>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <button onClick={() => navigate("/profile")} style={btnStyle}>
          My Profile
        </button>
        <button onClick={() => navigate("/mark-attendance")} style={btnStyle}>
          Mark Attendance
        </button>
        <button onClick={() => navigate("/attendance-history")} style={btnStyle}>
          Attendance History
        </button>
      </div>

      <div style={{ display: "flex", gap: "20px", marginTop: "30px", flexWrap: "wrap" }}>
        <div style={cardStyle}>
          <h3>Total Employees</h3>
          <p>50</p>
        </div>
        <div style={cardStyle}>
          <h3>Attendance Today</h3>
          <p>45 Present</p>
        </div>
        <div style={cardStyle}>
          <h3>Pending Leaves</h3>
          <p>5</p>
        </div>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "12px 25px",
  borderRadius: "10px",
  border: "none",
  background: "#4a6cff",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "16px",
  transition: "0.3s"
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  minWidth: "150px",
  textAlign: "center"
};