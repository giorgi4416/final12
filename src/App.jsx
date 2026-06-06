import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import WordResult from "./components/WordResult";
import NoResults from "./components/NoResults";

export default function App() {
  const [font, setFont] = useState("font-sans");
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [data, setData] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [lastWord, setLastWord] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.body.className = font;
  }, [font]);

  const handleSearch = async (word) => {
    setLoading(true);
    setSearchError("");
    setData(null);
    setNotFound(false);
    setLastWord(word);

    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
      );
      if (res.status === 404) {
        setNotFound(true);
        return;
      }
      if (!res.ok) {
        setSearchError("Something went wrong. Please try again.");
        return;
      }
      const json = await res.json();
      setData(json);
    } catch (err) {
      setSearchError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header font={font} setFont={setFont} theme={theme} setTheme={setTheme} />
      <SearchBar onSearch={handleSearch} loading={loading} error={searchError} />
      {loading && (
        <p style={{ textAlign: "center", color: "var(--text-muted)", padding: "40px" }}>
          Loading...
        </p>
      )}
      {!loading && notFound && <NoResults word={lastWord} />}
      {!loading && data && <WordResult data={data} />}
    </div>
  );
}