"use client";
import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();
      setMessages([
        ...newMessages,
        { role: "assistant", content: data.text || "Maaf, terjadi kesalahan." },
      ]);
    } catch {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Terjadi error saat memproses jawaban." },
      ]);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex", flexDirection: "column", height: "100vh",
      background: "linear-gradient(to bottom, #4B0082, black)", color: "white"
    }}>
      {/* Header */}
      <header style={{
        padding: "15px", textAlign: "center",
        fontWeight: "bold", fontSize: "24px", backgroundColor: "#6A0DAD"
      }}>
       👾 ANDREA - Assistent 🧠
      </header>

      {/* Chat area */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "15px", display: "flex",
        flexDirection: "column", gap: "10px"
      }}>
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.role === "user" ? "#8A2BE2" : "#333",
              padding: "10px 15px", borderRadius: "15px", maxWidth: "60%"
            }}
          >
            {msg.content}
          </div>
        ))}
        {loading && <p style={{ textAlign: "center", color: "#aaa" }}>Mengetik...</p>}
      </div>

      {/* Input */}
      <div style={{
        padding: "10px", backgroundColor: "#2C003E",
        display: "flex", gap: "10px"
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ketik pertanyaanmu..."
          style={{
            flex: 1, padding: "10px", borderRadius: "10px",
            border: "none", outline: "none", backgroundColor: "#444", color: "white"
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            backgroundColor: "#8A2BE2", border: "none",
            padding: "10px 15px", borderRadius: "10px",
            color: "white", fontWeight: "bold", cursor: "pointer"
          }}
        >
          Kirim
        </button>
      </div>
    </div>
  );
}