import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AttendanceHistory() {
  const navigate = useNavigate();

  const classes = ["Class 1", "Class 2"];
  const sectionsData = { "Class 1": ["A", "B"], "Class 2": ["A", "B"] };
  const studentsData = {
    "Class 1-A": [
      { id: "S001", name: "Student A" },
      { id: "S002", name: "Student B" }
    ],
    "Class 1-B": [
      { id: "S003", name: "Student C" },
      { id: "S004", name: "Student D" }
    ],
    "Class 2-A": [
      { id: "S005", name: "Student E" },
      { id: "S006", name: "Student F" }
    ],
    "Class 2-B": [
      { id: "S007", name: "Student G" },
      { id: "S008", name: "Student H" }
    ]
  };

  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [attendanceData, setAttendanceData] = useState({});
  const [monthlySummary, setMonthlySummary] = useState({ P: 0, A: 0, L: 0, H: 0 });
  const [dailySummary, setDailySummary] = useState({ P: 0, A: 0, L: 0 });

  const sections = selectedClass ? sectionsData[selectedClass] : [];
  const studentListKey = selectedClass && selectedSection ? `${selectedClass}-${selectedSection}` : "";
  const students = studentsData[studentListKey] || [];
  const selectedStudent = students.find(s => s.id === selectedStudentId);

  useEffect(() => {
    if (!selectedStudentId) return;
    const totalDays = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const newData = {};
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${selectedYear}-${String(selectedMonth + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
      const periods = Array.from({length:6}, () => {
        const r = Math.random();
        if (r < 0.6) return "P";
        if (r < 0.85) return "L";
        return "A";
      });
      let status = "Present";
      if (periods.every(p => p==="A")) status = "Absent";
      else if (periods.some(p => p==="L") && !periods.some(p=>"A")) status = "Late";
      else if (periods.some(p => p==="A") && periods.some(p => p==="P")) status = "Half";
      newData[dateStr] = { periods, status };
    }
    setAttendanceData(prev => ({ ...prev, [selectedStudentId]: newData }));
  }, [selectedStudentId, selectedMonth, selectedYear]);

  useEffect(() => {
    if (!selectedStudentId || !attendanceData[selectedStudentId]) return;
    const data = attendanceData[selectedStudentId];
    const summary = { P:0, A:0, L:0, H:0 };
    Object.values(data).forEach(day => {
      if(day.status==="Present") summary.P++;
      else if(day.status==="Absent") summary.A++;
      else if(day.status==="Late") summary.L++;
      else if(day.status==="Half") summary.H++;
    });
    setMonthlySummary(summary);
  }, [attendanceData, selectedStudentId]);

  useEffect(() => {
    if(!selectedDate || !attendanceData[selectedStudentId]?.[selectedDate]) return;
    const periods = attendanceData[selectedStudentId][selectedDate].periods;
    const summary = { P:0, A:0, L:0 };
    periods.forEach(p => {
      if(p==="P") summary.P++;
      else if(p==="A") summary.A++;
      else summary.L++;
    });
    setDailySummary(summary);
  }, [selectedDate, attendanceData, selectedStudentId]);

  const getStatusColor = (studentId, dateStr) => {
    const rec = attendanceData[studentId]?.[dateStr];
    if(!rec) return "#ccc";
    if(rec.status==="Present") return "green";
    if(rec.status==="Absent") return "red";
    if(rec.status==="Late") return "yellow";
    if(rec.status==="Half") return "orange";
    return "#ccc";
  };

  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const daysInMonth = (y,m)=> new Date(y,m+1,0).getDate();
  const firstDayOfMonth = (y,m)=> new Date(y,m,1).getDay();

  const generateCalendar = () => {
    const totalDays = daysInMonth(selectedYear, selectedMonth);
    const firstDay = firstDayOfMonth(selectedYear, selectedMonth);
    const calendar = [];
    let dayCounter=1;
    for(let i=0;i<6;i++){
      const week=[];
      for(let j=0;j<7;j++){
        if(i===0 && j<firstDay) week.push(null);
        else if(dayCounter>totalDays) week.push(null);
        else { week.push(dayCounter); dayCounter++; }
      }
      calendar.push(week);
    }
    return calendar;
  }

  const calendar = generateCalendar();

  return (
    <div style={{padding:"20px", fontFamily:"Arial, sans-serif", background:"#eef2ff", minHeight:"100vh"}}>
      <h1>Attendance History</h1>

      <button onClick={()=>navigate("/employee/dashboard")} style={{...btnStyle, marginBottom:"15px"}}>Back to Dashboard</button>

      <div style={{display:"flex", gap:"15px", marginBottom:"15px", flexWrap:"wrap"}}>
        <select value={selectedClass} onChange={e=>{setSelectedClass(e.target.value); setSelectedSection(""); setSelectedStudentId("");}} style={selectStyle}>
          <option value="">--Select Class--</option>
          {classes.map(c=><option key={c} value={c}>{c}</option>)}
        </select>

        <select value={selectedSection} onChange={e=>{setSelectedSection(e.target.value); setSelectedStudentId("");}} style={selectStyle} disabled={!selectedClass}>
          <option value="">--Select Section--</option>
          {sections.map(s=><option key={s} value={s}>{s}</option>)}
        </select>

        <select value={selectedStudentId} onChange={e=>setSelectedStudentId(e.target.value)} style={selectStyle} disabled={!selectedSection}>
          <option value="">--Select Student ID--</option>
          {students.map(s=><option key={s.id} value={s.id}>{s.id}</option>)}
        </select>

        {selectedStudent && <span style={{alignSelf:"center", fontWeight:"bold"}}>Name: {selectedStudent.name}</span>}
      </div>

      {selectedStudentId && (
        <div style={{marginBottom:"10px"}}>
          <strong>Monthly Summary:</strong> Present: {monthlySummary.P}, Absent: {monthlySummary.A}, Late: {monthlySummary.L}, Half: {monthlySummary.H}
        </div>
      )}

      <div style={{marginBottom:"20px"}}>
        <select value={selectedMonth} onChange={e=>setSelectedMonth(parseInt(e.target.value))} style={selectStyle}>
          {monthNames.map((m,idx)=><option key={idx} value={idx}>{m}</option>)}
        </select>
        <input type="number" value={selectedYear} onChange={(e)=>setSelectedYear(parseInt(e.target.value))} style={{...selectStyle, width:"100px", marginLeft:"10px"}}/>
      </div>

      {selectedStudentId && (
        <div>
          <div style={{display:"grid", gridTemplateColumns:"repeat(7, 1fr)", gap:"5px"}}>
            {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=><div key={d} style={{fontWeight:"bold", textAlign:"center"}}>{d}</div>)}
            {calendar.flat().map((day,idx)=>{
              if(!day) return <div key={idx}></div>;
              const dateStr=`${selectedYear}-${String(selectedMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
              const color = getStatusColor(selectedStudentId,dateStr);
              return (
                <div key={idx} onClick={()=>setSelectedDate(dateStr)} style={{
                  height:"60px", display:"flex", alignItems:"center", justifyContent:"center",
                  backgroundColor: color, color:"#fff", fontWeight:"bold", cursor:"pointer", borderRadius:"6px"
                }}>{day}</div>
              )
            })}
          </div>

          {selectedDate && attendanceData[selectedStudentId]?.[selectedDate] && (
            <div style={{background:"white", padding:"15px", borderRadius:"10px", boxShadow:"0 5px 15px rgba(0,0,0,0.1)", marginTop:"20px"}}>
              <h3>Details for {selectedDate}</h3>
              <table style={{width:"100%", borderCollapse:"collapse"}}>
                <thead>
                  <tr><th style={thStyle}>Period</th><th style={thStyle}>Status</th></tr>
                </thead>
                <tbody>
                  {attendanceData[selectedStudentId][selectedDate].periods.map((p,idx)=>(
                    <tr key={idx}>
                      <td style={tdStyle}>Period {idx+1}</td>
                      <td style={{...tdStyle,color:p==="P"?"green":p==="A"?"red":"orange"}}>{p==="P"?"Present":p==="A"?"Absent":"Late"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{marginTop:"10px", fontWeight:"bold"}}>
                Day Summary: Present: {dailySummary.P}, Absent: {dailySummary.A}, Late: {dailySummary.L}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const selectStyle={padding:"8px 12px", borderRadius:"6px", border:"1px solid #ccc", fontSize:"14px"};
const thStyle={border:"1px solid #ccc", padding:"8px", background:"#f0f0f0"};
const tdStyle={border:"1px solid #ccc", padding:"8px", textAlign:"center"};
const btnStyle={padding:"10px 20px", border:"none", borderRadius:"6px", background:"#4a6cff", color:"#fff", cursor:"pointer", fontWeight:"bold"};