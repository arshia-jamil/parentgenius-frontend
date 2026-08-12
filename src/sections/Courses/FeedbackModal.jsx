import React, { useState } from "react";

export default function FeedbackModal({ onClose }) {
  const [rating, setRating] = useState(4);
  const [comment, setComment] = useState("");
  const [helped, setHelped] = useState(true);

  const primaryBlue = "#3B71F7";
  const accentGreen = "#39b54a";

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.65)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div style={{ backgroundColor: "#ffffff", borderRadius: "16px", padding: "0 0 24px 0", width: "90%", maxWidth: "420px", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)", overflow: "hidden" }} onClick={(e) => e.stopPropagation()}>
        
        {/* Blue Header Bar */}
        <div style={{ backgroundColor: primaryBlue, padding: "16px", color: "#fff", textAlign: "center", fontWeight: "800", fontSize: "16px", position: "relative" }}>
          🎓 ParentGenius
          <button onClick={onClose} style={{ position: "absolute", right: "16px", top: "14px", background: "none", border: "none", color: "#fff", fontSize: "16px", cursor: "pointer" }}>✕</button>
        </div>

        <div style={{ padding: "24px", textAlign: "center" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "700", margin: "0 0 12px 0", color: "#0f172a" }}>Did this solution help?</h3>
          
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginBottom: "16px" }}>
            <button onClick={() => setHelped(true)} style={{ backgroundColor: helped ? accentGreen : "#e2e8f0", color: helped ? "#fff" : "#475569", border: "none", padding: "10px 32px", borderRadius: "8px", fontWeight: "700", cursor: "pointer" }}>Yes</button>
            <button onClick={() => setHelped(false)} style={{ backgroundColor: !helped ? "#ef4444" : "#e2e8f0", color: !helped ? "#fff" : "#475569", border: "none", padding: "10px 32px", borderRadius: "8px", fontWeight: "700", cursor: "pointer" }}>No</button>
          </div>

          <p style={{ fontSize: "11px", color: "#64748b", margin: "0 0 16px 0", lineHeight: "1.4" }}>
            If not, explore our community-rated solutions, guidance, or additional resources.
          </p>

          <p style={{ fontSize: "12px", fontWeight: "700", color: "#0f172a", margin: "0 0 6px 0" }}>Provide your feedback:</p>

          {/* Star Rating */}
          <div style={{ fontSize: "28px", cursor: "pointer", marginBottom: "16px" }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} onClick={() => setRating(star)} style={{ color: star <= rating ? "#f59e0b" : "#cbd5e1", transition: "color 0.15s" }}>★</span>
            ))}
          </div>

          <textarea
            placeholder="Type here..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={{ width: "100%", height: "80px", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "12px", outline: "none", resize: "none", marginBottom: "20px", boxSizing: "border-box" }}
          />

          <button onClick={onClose} style={{ width: "100%", backgroundColor: primaryBlue, color: "#ffffff", border: "none", padding: "12px", borderRadius: "8px", fontWeight: "700", fontSize: "14px", cursor: "pointer" }}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}