import { useState } from "react";
import useCountries from "../hooks/useCountries";
import CountryCard from "../components/CountryCard";
import "../styles/App.css";

function Home() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState("");

  const { countries, loading, error } = useCountries(
    search,
    region,
    sort
  );

  const trimmedSearch = search.trim();

  return (
    <div className="home">
      {/* CONTROLS */}
      <div className="controls">
        {/* SEARCH */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for a country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search for a country"
          />
        </div>

        {/* FILTERS */}
        <div className="filter-bar">
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            <option value="">All Regions</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="name">Name A-Z</option>
            <option value="population">Population High-Low</option>
          </select>
        </div>
      </div>

      {/* STATES */}
      {loading && (
        <p className="page-status">Loading countries...</p>
      )}

      {error && (
        <p className="page-status page-status--error">
          {error}
        </p>
      )}

      {/* EMPTY STATE */}
      {!loading && !error && countries.length === 0 && (
        <p className="page-status">
          {trimmedSearch || region
            ? "No countries found 😢"
            : "Start typing to search countries"}
        </p>
      )}

      {/* GRID */}
      <div className="cards-grid">
        {countries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;