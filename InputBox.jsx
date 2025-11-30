export default function InputBox({ label, type }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <label style={{ fontSize: "14px", fontWeight: "bold" }}>{label}</label>
      <input
        type={type}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "5px",
          borderRadius: "8px",
          border: "1px solid #d0d0d0",
          fontSize: "14px"
        }}
      />
    </div>
  );
}