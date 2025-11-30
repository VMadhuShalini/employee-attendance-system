import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import EmployeeProfile from "./pages/EmployeeProfile";
import MarkAttendance from "./pages/MarkAttendance";
import AttendanceHistory from "./pages/AttendanceHistory";
import Auth from "./pages/Auth";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/dashboard" element={<EmployeeDashboard />} />
        <Route path="/profile" element={<EmployeeProfile />} />
        <Route path="/mark-attendance" element={<MarkAttendance />} />
        <Route path="/attendance-history" element={<AttendanceHistory />} />
      </Routes>
    </Router>
  );
}

export default App;