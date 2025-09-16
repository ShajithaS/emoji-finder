import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [emojis, setEmojis] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState(""); // ✅ new state
  const [showResults, setShowResults] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    fetch(
      "https://emoji-api.com/emojis?access_key=290027b8e5849c7e9d80be6db5f38db7c587e058"
    )
      .then((res) => res.json())
      .then((data) => {
        setEmojis(data);
      })
      .catch((err) => console.error(err));
  }, []);

  // ✅ filter only using query
  const filteredEmojis = emojis.filter(
    (emoji) =>
      emoji.slug.toLowerCase().includes(query.toLowerCase()) ||
      emoji.character.includes(query)
  );

  const handleEmojiClick = (emoji) => {
    setSelectedEmoji(emoji);
    setShowPopup(true);
    navigator.clipboard.writeText(emoji.character);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const handleSearch = () => {
    if (search.trim()) {
      setQuery(search);   // ✅ set query only when search button is clicked
      setShowResults(true);
    }
  };

  const handleInputChange = (e) => {
    setSearch(e.target.value); // ✅ just update typing value
    if (!e.target.value.trim()) {
      setShowResults(false);
    }
  };

  return (
    <div className="app">
      <div className="search-container">
        <h1>✨ Emoji Finder</h1>
        <p className="subtitle">Find the perfect emoji for any moment</p>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Type to search emojis..."
            value={search}
            onChange={handleInputChange}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            className="search-box"
          />
          <button onClick={handleSearch} className="search-button">
            Search
          </button>
        </div>
      </div>

      {showResults && query && (
        <div className="results-container">
          <h2 className="results-title">
            {filteredEmojis.length}{" "}
            {filteredEmojis.length === 1 ? "result" : "results"} found
          </h2>
          <div className="emoji-list">
            {filteredEmojis.length > 0 ? (
              filteredEmojis.map((emoji) => (
                <div
                  key={emoji.slug}
                  className="emoji-item"
                  onClick={() => handleEmojiClick(emoji)}
                >
                  <span className="emoji">{emoji.character}</span>
                  <span className="emoji-name">{emoji.slug}</span>
                </div>
              ))
            ) : (
              <p className="no-results">No emojis found. Try a different search!</p>
            )}
          </div>
        </div>
      )}

      {showPopup && selectedEmoji && (
        <div className="popup">
          Emoji {selectedEmoji.character} copied to clipboard!
        </div>
      )}
    </div>
  );
}

export default App;