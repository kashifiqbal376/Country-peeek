import { useEffect, useState } from "react";

export default function useCountry(code) {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!code) return;

    setLoading(true);
    setError("");

    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then((res) => {
        if (!res.ok) throw new Error("Invalid country");
        return res.json();
      })
      .then((data) => {
        setCountry(data[0]);
      })
      .catch(() => {
        setError("Country not found");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [code]);

  return { country, loading, error };
}