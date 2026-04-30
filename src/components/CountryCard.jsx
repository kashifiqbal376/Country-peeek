import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";
import "../styles/App.css";

function CountryCard({ country }) {
  const { favourites, dispatch } = useFavourites();

  const isSaved = favourites.some(
    (c) => c.cca3 === country.cca3
  );

  const toggleFavourite = () => {
    dispatch({ type: "TOGGLE", payload: country });
  };

  return (
    <div className="card">
      <Link to={`/country/${country.cca3}`}>
        <img
          src={country.flags.svg}
          alt={`Flag of ${country.name.common}`}
        />

        <h2 className="card__name">
          {country.name.common}
        </h2>
      </Link>

      <button
        onClick={toggleFavourite}
        className="fav-btn"
        aria-label={
          isSaved
            ? `Remove ${country.name.common} from favourites`
            : `Save ${country.name.common} to favourites`
        }
        aria-pressed={isSaved}
      >
        {isSaved ? "♥ Saved" : "♡ Save"}
      </button>
    </div>
  );
}

export default CountryCard;