import { useParams, Link } from "react-router-dom";
import useCountry from "../hooks/useCountry";
import "../styles/App.css";

function CountryPage() {
  const { code } = useParams();
  const { country, loading, error } = useCountry(code);

  if (loading) {
    return <p className="page-status">Loading...</p>;
  }

  if (error) {
    return (
      <p className="page-status page-status--error">
        {error}
      </p>
    );
  }

  return (
    <div className="country-page">
      <Link to="/" className="back-btn">
        ← Back
      </Link>

      <div className="country-page__layout">
        <img
          src={country.flags.svg}
          alt={`Flag of ${country.name.common}`}
        />

        <div className="country-page__details">
          <h1>{country.name.common}</h1>

          <p>
            <strong>Capital:</strong>{" "}
            {country.capital?.[0] ?? "N/A"}
          </p>

          <p>
            <strong>Region:</strong> {country.region}
          </p>

          <p>
            <strong>Subregion:</strong>{" "}
            {country.subregion ?? "N/A"}
          </p>

          <p>
            <strong>Population:</strong>{" "}
            {country.population.toLocaleString()}
          </p>

          <p>
            <strong>Languages:</strong>{" "}
            {country.languages
              ? Object.values(country.languages).join(", ")
              : "N/A"}
          </p>

          <p>
            <strong>Currencies:</strong>{" "}
            {country.currencies
              ? Object.values(country.currencies)
                  .map((c) => c.name)
                  .join(", ")
              : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CountryPage;