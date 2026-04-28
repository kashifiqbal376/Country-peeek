import { useState } from "react";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import useCountries from "../hooks/useCountries";

function Home() {
  const { countries, loading, error } = useCountries();

  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("");

  const displayed = [...(countries || [])]
    .filter((c) =>
      c.name.common.toLowerCase().includes(query.toLowerCase())
    )
    .filter((c) => region === "All" || c.region === region)
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(b.name.common);
      }
      if (sortBy === "population") {
        return b.population - a.population;
      }
      return 0;
    });

  return (
    <main className="home">
      <div className="controls">
        <SearchBar query={query} onQueryChange={setQuery} />

        <FilterBar
          region={region}
          onRegionChange={setRegion}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>Error loading countries</p>}

      <div className="cards-grid">
        {displayed.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </main>
  );
}

export default Home;