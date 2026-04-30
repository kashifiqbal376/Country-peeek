import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/App.css";

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <h1 className="header__title">
        <Link to="/">CountryPeek</Link>
      </h1>

      <nav className="header__nav">
        <Link to="/">Home</Link>
        <Link to="/favourites">Favourites</Link>

        <button
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label={
            theme === "light"
              ? "Switch to dark mode"
              : "Switch to light mode"
          }
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </nav>
    </header>
  );
}

export default Header;