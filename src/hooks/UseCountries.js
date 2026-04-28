import { useState, useEffect } from "react";

function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3"
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setCountries(data);
      } catch (err) {
        console.error(err);
        setError("Error loading countries");
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return { countries, loading, error };
}

export default useCountries;