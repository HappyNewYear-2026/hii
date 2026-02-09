import { useNavigate } from "react-router-dom";
import giftBox from "../assets/giftbox.png";

export default function GiftPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg,#ff9a9e,#fad0c4)",
      textAlign: "center"
    }}>
      <h1 style={{ color: "#fff" }}>Hey… 💖</h1>
      <p style={{ color: "#fff", maxWidth: 400 }}>
        I have something special for you 🎁
      </p>
      <img
        src={giftBox}
        style={{ width: 180, cursor: "pointer" }}
        onClick={() => navigate("/birthday")}
      />
      <span style={{ color: "#fff", marginTop: 15 }}>Tap the gift 🎁</span>
    </div>
  );
}
