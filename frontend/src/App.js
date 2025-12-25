import React, { useEffect, useState } from "react";
import CommentBox from "./commentBox";
import "./App.css";

function App() {
  const [isDark, setIsDark] = useState(false);

  // Load saved theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.body.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    document.body.classList.toggle("dark");
    const darkMode = document.body.classList.contains("dark");
    setIsDark(darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Dark/Light toggle */}
      <button
        className="add-btn"
        onClick={toggleTheme}
        style={{ marginBottom: "20px" }}
      >
        {isDark ? "☀️ Light" : "🌙 Dark"}
      </button>

      <h1>Task Comments CRUD</h1>
      <CommentBox taskId={1} />
    </div>
  );
}

export default App;
