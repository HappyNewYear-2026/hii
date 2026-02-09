import { useLocation } from "react-router-dom";

export default function FinalPage() {
  const { state } = useLocation();
  const name = state?.name || "My Love";

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg,#ff9a9e,#fad0c4)",
      textAlign: "center"
    }}>
      <h1 style={{ color: "#fff" }}>
        Happy Birthday <br /> {name} 💖
      </h1>
    </div>
  );
}
