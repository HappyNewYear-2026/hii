import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import music from "../assets/music.mp3";

export default function BirthdayPage() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const audio = new Audio(music);
    audio.loop = true;
    audio.volume = 0.6;
    audio.play().catch(() => {});
    return () => audio.pause();
  }, []);

  return (
    <div style={{
      height: "100vh",
      background: "linear-gradient(135deg,#fbc2eb,#a6c1ee)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      overflow: "hidden"
    }}>
      <h1 style={{ color: "#fff" }}>Type your Beautiful Name 💕</h1>

      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Your name..."
        style={{
          marginTop: 20,
          padding: "14px 20px",
          borderRadius: 30,
          border: "none",
          textAlign: "center"
        }}
      />

      {name && (
        <button
          onClick={() => navigate("/final", { state: { name } })}
          style={{
            marginTop: 25,
            padding: "12px 28px",
            borderRadius: 30,
            border: "none",
            background: "#ff7675",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Continue 💌
        </button>
      )}

      <style>
        {`
          @keyframes fall {
            0% { transform: translateY(-10%); }
            100% { transform: translateY(120vh); }
          }
          body::before {
            content: "💖 💕 💗 💓 💞";
            position: fixed;
            width: 100%;
            top: -10%;
            left: 0;
            font-size: 2rem;
            animation: fall 8s linear infinite;
            opacity: 0.6;
          }
        `}
      </style>
    </div>
  );
}
