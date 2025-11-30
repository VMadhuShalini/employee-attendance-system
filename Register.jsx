import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [employeeId,setEmployeeId] = useState("");
  const [department,setDepartment] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try{
      const res = await fetch("http://localhost:5000/api/auth/register",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ name,email,password,employeeId,department,role:"employee" })
      });
      const data = await res.json();
      if(res.ok){
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else alert(data.message);
    }catch(err){
      console.error(err);
    }
  };

  return (
    <div style={{ padding:"50px", display:"flex", flexDirection:"column", alignItems:"center" }}>
      <h1>Register</h1>
      <input type="text" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <input type="text" placeholder="Employee ID" value={employeeId} onChange={e=>setEmployeeId(e.target.value)} />
      <input type="text" placeholder="Department" value={department} onChange={e=>setDepartment(e.target.value)} />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}