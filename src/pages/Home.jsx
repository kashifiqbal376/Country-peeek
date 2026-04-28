import { useState } from "react";
import useCountries from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";
import "../styles/App.css";

function Home() {
  const { countries, loading, error } = useCountries();

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState("");

  // 🔥 IMPORTANT: handle loading BEFORE filtering
  if (loading) {
    return <p className="page-status">Loading countries...</p>;
  }

  if (error) {
    return <p className="page-status page-status--error">{error}</p>;
  }

  // Now safe to filter
  let filtered = countries
    .filter((c) =>
      c.name.common.toLowerCase().includes(search.toLowerCase())
    )
    .filter((c) => (region ? c.region === region : true));

  if (sort === "name") {
    filtered.sort((a, b) => a.name.common.localeCompare(b.name.common));
  } else if (sort === "population") {
    filtered.sort((a, b) => b.population - a.population);
  }

  return (
    <div className="home">
      <div className="controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for a country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-bar">
          <select onChange={(e) => setRegion(e.target.value)}>
            <option value="">All Regions</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
          </select>

          <select onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort</option>
            <option value="name">Name A-Z</option>
            <option value="population">Population High-Low</option>
          </select>
        </div>
      </div>

      {/* No results state */}
      {filtered.length === 0 ? (
        <p className="page-status">No countries found 😢</p>
      ) : (
        <div className="cards-grid">
          {filtered.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;