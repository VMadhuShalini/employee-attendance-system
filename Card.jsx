export default function Card({ title, value, icon, color }) {
  return (
    <div style={{
      background: "white",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      flex: "1",
      margin: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      cursor: "pointer",
      transition: "0.3s",
    }}>
      <div>
        <h3 style={{ margin: 0, fontSize: "16px", color: "#555" }}>{title}</h3>
        <h2 style={{ margin: "5px 0 0 0", fontSize: "24px" }}>{value}</h2>
      </div>
      <div style={{
        fontSize: "40px",
        color: color || "#4a6cff"
      }}>
        {icon}
      </div>
    </div>
  );
}