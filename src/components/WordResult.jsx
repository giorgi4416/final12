import { useRef } from "react";

export default function WordResult({ data }) {
  const audioRef = useRef(null);

  if (!data || !data.length) return null;

  const entry = data[0];
  const word = entry.word;
  const phonetic = entry.phonetics?.find((p) => p.text)?.text || entry.phonetic || "";
  const audioUrl = entry.phonetics?.find((p) => p.audio && p.audio !== "")?.audio || "";
  const meanings = entry.meanings || [];
  const sourceUrls = entry.sourceUrls || [];

  return (
    <div style={{ animation: "fadeInUp 0.4s ease" }}>
      {/* Word header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <div>
          <h1 style={{ fontSize: "clamp(36px, 8vw, 64px)", fontWeight: 700, letterSpacing: "-2px", color: "var(--text-primary)", lineHeight: 1, marginBottom: "8px" }}>
            {word}
          </h1>
          {phonetic && (
            <p style={{ color: "var(--accent)", fontSize: "20px" }}>{phonetic}</p>
          )}
        </div>

        {audioUrl && (
          <>
            <audio ref={audioRef} src={audioUrl} />
            <button
              onClick={() => audioRef.current && audioRef.current.play()}
              style={{ width: "64px", height: "64px", borderRadius: "50%", border: "none", background: "rgba(124,58,237,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <polygon points="5,3 19,10 5,17" fill="var(--accent)" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Meanings */}
      {meanings.map((meaning, i) => (
        <div key={i} style={{ marginBottom: "40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "24px" }}>
            <span style={{ fontSize: "18px", fontStyle: "italic", fontWeight: 700, whiteSpace: "nowrap" }}>
              {meaning.partOfSpeech}
            </span>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          </div>

          <p style={{ color: "var(--text-muted)", fontSize: "16px", marginBottom: "16px" }}>Meaning</p>

          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
            {meaning.definitions.map((def, j) => (
              <li key={j} style={{ display: "flex", gap: "16px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent)", flexShrink: 0, marginTop: "8px", display: "block" }} />
                <div>
                  <p style={{ fontSize: "16px", lineHeight: 1.7 }}>{def.definition}</p>
                  {def.example && (
                    <p style={{ color: "var(--text-muted)", fontSize: "15px", marginTop: "6px" }}>"{def.example}"</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {meaning.synonyms?.length > 0 && (
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ color: "var(--text-muted)" }}>Synonyms</span>
              {meaning.synonyms.slice(0, 5).map((s, k) => (
                <span key={k} style={{ color: "var(--accent)", fontWeight: 700 }}>{s}</span>
              ))}
            </div>
          )}

          {meaning.antonyms?.length > 0 && (
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center", marginTop: "8px" }}>
              <span style={{ color: "var(--text-muted)" }}>Antonyms</span>
              {meaning.antonyms.slice(0, 5).map((a, k) => (
                <span key={k} style={{ color: "var(--error)", fontWeight: 700 }}>{a}</span>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Source */}
      {sourceUrls?.length > 0 && (
        <div style={{ marginTop: "24px", paddingTop: "24px", borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
            <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>Source</span>
            <a href={sourceUrls[0]} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-primary)", fontSize: "14px", textDecoration: "underline" }}>
              {sourceUrls[0]}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}