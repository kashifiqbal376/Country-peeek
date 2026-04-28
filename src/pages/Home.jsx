import { useState, useEffect } from "react";
import CountryCard from "../components/CountryCard";
import "../styles/App.css";

function Home() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch countries when query changes
  useEffect(() => {
    if (!query) {
      setCountries([]);
      return;
    }

    const fetchCountries = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `https://restcountries.com/v3.1/name/${query}`
        );

        if (!res.ok) {
          throw new Error("No countries found");
        }

        const data = await res.json();
        setCountries(data);
      } catch (err) {
        setError(err.message);
        setCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, [query]);

  return (
    <div className="home">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search for a country..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      {/* Loading */}
      {loading && <p className="page-status">Loading...</p>}

      {/* Error */}
      {error && (
        <p className="page-status page-status--error">{error}</p>
      )}

      {/* ✅ GRID (THIS FIXES YOUR ISSUE) */}
      <div className="country-grid">
        {countries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;