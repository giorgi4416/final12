import { useState } from "react";

export default function SearchBar({ onSearch, loading, error }) {
  const [value, setValue] = useState("");

  const search = () => {
    const trimmed = value.trim();
    if (trimmed) onSearch(trimmed);
  };

  return (
    <div style={{ marginBottom: "40px" }}>
      <div style={{ display: "flex", alignItems: "center", background: "var(--input-bg)", borderRadius: "16px", border: error ? "2px solid var(--error)" : "2px solid transparent" }}>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="Search for any word..."
          disabled={loading}
          style={{ flex: 1, border: "none", outline: "none", background: "transparent", padding: "18px 20px", fontSize: "18px", color: "var(--text-primary)", fontFamily: "inherit", fontWeight: 700 }}
        />
        <button
          onClick={search}
          disabled={loading}
          style={{ background: "var(--accent)", border: "none", width: "56px", height: "56px", borderRadius: "12px", margin: "4px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
        >
          {loading ? (
            <span style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "block" }} />
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10.7 10.7L14 14M6.5 12a5.5 5.5 0 100-11 5.5 5.5 0 000 11z" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
      {error && <p style={{ color: "var(--error)", fontSize: "14px", marginTop: "8px", fontWeight: 500 }}>{error}</p>}
    </div>
  );
}