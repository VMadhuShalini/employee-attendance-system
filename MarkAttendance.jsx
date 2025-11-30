import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MarkAttendance() {
  const navigate = useNavigate();

  const classes = ["Class 1", "Class 2", "Class 3", "Class 4"];
  const sections = ["A", "B", "C", "D"];
  const periods = ["Period 1","Period 2","Period 3","Period 4","Period 5","Period 6"];

  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("");

  const [students, setStudents] = useState([
    { id: "S001", name: "Student A", present: false, late: false, absent: false },
    { id: "S002", name: "Student B", present: false, late: false, absent: false },
    { id: "S003", name: "Student C", present: false, late: false, absent: false },
    { id: "S004", name: "Student D", present: false, late: false, absent: false },
    { id: "S005", name: "Student E", present: false, late: false, absent: false }
  ]);

  const handleCheckboxChange = (index, field) => {
    const updatedStudents = [...students];
    updatedStudents[index][field] = !updatedStudents[index][field];
    setStudents(updatedStudents);
  };

  const handleSubmit = () => {
    alert("Attendance submitted!");
    console.log({ selectedClass, selectedSection, selectedPeriod, students });
  };

  return (
    <div style={pageStyle}>
      <button style={backBtn} onClick={() => navigate(-1)}>← Back</button>
      <h1 style={{ marginBottom: "20px" }}>Mark Attendance</h1>

      <div style={{ display: "flex", gap: "15px", marginBottom: "25px", flexWrap: "wrap" }}>
        <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} style={selectStyle}>
          <option value="">--Select Class--</option>
          {classes.map((c, idx) => <option key={idx} value={c}>{c}</option>)}
        </select>

        <select value={selectedSection} onChange={e => setSelectedSection(e.target.value)} style={selectStyle}>
          <option value="">--Select Section--</option>
          {sections.map((s, idx) => <option key={idx} value={s}>{s}</option>)}
        </select>

        <select value={selectedPeriod} onChange={e => setSelectedPeriod(e.target.value)} style={selectStyle}>
          <option value="">--Select Period--</option>
          {periods.map((p, idx) => <option key={idx} value={p}>{p}</option>)}
        </select>
      </div>

      {selectedClass && selectedSection && selectedPeriod && (
        <div style={{ marginTop: "20px" }}>
          <div style={tableHeader}>
            <span style={{ flex: 1 }}>Student ID</span>
            <span style={{ flex: 2 }}>Name</span>
            <span style={{ flex: 3 }}>Status</span>
          </div>
          {students.map((student, index) => (
            <div key={student.id} style={studentRow}>
              <span style={{ flex: 1 }}>{student.id}</span>
              <span style={{ flex: 2 }}>{student.name}</span>
              <div style={{ flex: 3, display: "flex", gap: "10px" }}>
                <label style={checkboxLabel}>
                  <input type="checkbox" checked={student.present} onChange={() => handleCheckboxChange(index, "present")} />
                  Present
                </label>
                <label style={checkboxLabel}>
                  <input type="checkbox" checked={student.late} onChange={() => handleCheckboxChange(index, "late")} />
                  Late
                </label>
                <label style={checkboxLabel}>
                  <input type="checkbox" checked={student.absent} onChange={() => handleCheckboxChange(index, "absent")} />
                  Absent
                </label>
              </div>
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <button style={submitBtn} onClick={handleSubmit}>Submit Attendance</button>
          </div>
        </div>
      )}
    </div>
  );
}

const pageStyle = { padding: "30px", minHeight: "100vh", background: "#eef2ff", fontFamily: "Arial, sans-serif" };
const selectStyle = { padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "14px" };
const tableHeader = { display: "flex", padding: "10px 15px", fontWeight: "bold", background: "#d0d7ff", borderRadius: "10px", marginBottom: "10px" };
const studentRow = { display: "flex", alignItems: "center", padding: "10px 15px", borderRadius: "10px", background: "white", boxShadow: "0 4px 10px rgba(0,0,0,0.1)", marginBottom: "10px" };
const checkboxLabel = { display: "flex", alignItems: "center", gap: "5px", fontSize: "14px", cursor: "pointer" };
const submitBtn = { padding: "12px 30px", borderRadius: "10px", border: "none", background: "#4a6cff", color: "white", fontWeight: "bold", fontSize: "16px", cursor: "pointer", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" };
const backBtn = { padding: "8px 15px", marginBottom: "20px", borderRadius: "6px", border: "none", background: "#4a6cff", color: "white", fontWeight: "bold", cursor: "pointer" };