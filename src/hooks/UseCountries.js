import { useEffect, useState } from "react";

export default function useCountries(search, region, sort) {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const trimmed = search.trim();

    // ✅ Prevent unnecessary fetch
    if (!trimmed && !region) {
      setCountries([]);
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    const timer = setTimeout(() => {
      fetch("https://restcountries.com/v3.1/all")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch");
          return res.json();
        })
        .then((data) => {
          let filtered = data;

          // 🔍 Search filter
          if (trimmed) {
            filtered = filtered.filter((country) =>
              country.name.common
                .toLowerCase()
                .includes(trimmed.toLowerCase())
            );
          }

          // 🌍 Region filter
          if (region) {
            filtered = filtered.filter(
              (country) => country.region === region
            );
          }

          // 🔤 Sorting
          if (sort === "name") {
            filtered = [...filtered].sort((a, b) =>
              a.name.common.localeCompare(b.name.common)
            );
          } else if (sort === "population") {
            filtered = [...filtered].sort(
              (a, b) => b.population - a.population
            );
          }

          // ❗ Empty result handling
          if (filtered.length === 0) {
            setError("No countries found");
          }

          setCountries(filtered);
        })
        .catch(() => {
          setError("Error loading countries");
          setCountries([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 400); // ✅ debounce delay

    return () => clearTimeout(timer);
  }, [search, region, sort]);

  return { countries, loading, error };
}