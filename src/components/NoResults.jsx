export default function NoResults({ word }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px", animation: "fadeInUp 0.4s ease" }}>
      <div style={{ fontSize: "64px", marginBottom: "24px" }}>😕</div>
      <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "16px" }}>No Definitions Found</h2>
      <p style={{ color: "var(--text-secondary)", lineHeight: 1.6, maxWidth: "400px", margin: "0 auto" }}>
        Sorry pal, we couldn't find definitions for <strong>"{word}"</strong>. Try searching another word.
      </p>
    </div>
  );
}