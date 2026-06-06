import { useState, useRef, useEffect } from "react";

const fonts = [
  { label: "Sans Serif", value: "font-sans" },
  { label: "Serif", value: "font-serif" },
  { label: "Mono", value: "font-mono" },
];

export default function Header({ font, setFont, theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = fonts.find((f) => f.value === font) || fonts[0];

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "48px" }}>
      <svg width="32" height="36" viewBox="0 0 32 36" fill="none">
        <path d="M1 1h20a10 10 0 0 1 0 20H1V1zM1 21h22" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {/* Font dropdown */}
        <div ref={ref} style={{ position: "relative" }}>
          <button
            onClick={() => setOpen((v) => !v)}
            style={{ display: "flex", alignItems: "center", background: "none", border: "none", cursor: "pointer", color: "var(--text-primary)", fontWeight: 700, fontSize: "14px", fontFamily: "inherit" }}
          >
            {current.label}
            <svg width="12" height="8" viewBox="0 0 12 8" style={{ marginLeft: "10px" }} fill="none">
              <path d="M1 1l5 5 5-5" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </button>

          {open && (
            <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "16px", padding: "12px", minWidth: "150px", boxShadow: "0 8px 32px rgba(0,0,0,0.15)", zIndex: 999 }}>
              {fonts.map((f) => (
                <button
                  key={f.value}
                  onClick={() => { setFont(f.value); document.body.className = f.value; setOpen(false); }}
                  style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", padding: "8px 12px", fontSize: "14px", fontFamily: "inherit", fontWeight: font === f.value ? 700 : 400, color: font === f.value ? "var(--accent)" : "var(--text-primary)", borderRadius: "8px" }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ width: "1px", height: "32px", background: "var(--border)" }} />

        {/* Theme toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            style={{ width: "44px", height: "24px", borderRadius: "12px", border: "none", cursor: "pointer", background: theme === "dark" ? "var(--accent)" : "var(--text-muted)", position: "relative", transition: "background 0.3s", padding: 0 }}
          >
            <span style={{ position: "absolute", top: "3px", left: "3px", width: "18px", height: "18px", borderRadius: "50%", background: "#fff", transition: "transform 0.3s", transform: theme === "dark" ? "translateX(20px)" : "translateX(0)" }} />
          </button>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" stroke={theme === "dark" ? "var(--accent)" : "var(--text-muted)"} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}