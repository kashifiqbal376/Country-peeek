import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

function CountryCard({ country }) {
  const { flags, name, population, region, capital, cca3 } = country;

  const { favourites, dispatch } = useFavourites();
  const isSaved = favourites.some((f) => f.cca3 === cca3);

  function handleFavourite(e) {
    e.stopPropagation(); // ✅ prevent navigation when clicking button

    if (isSaved) {
      dispatch({ type: "REMOVE_FAVOURITE", payload: cca3 });
    } else {
      dispatch({ type: "ADD_FAVOURITE", payload: country });
    }
  }

  return (
    <Link to={`/country/${cca3}`} className="card"> {/* ✅ MUST BE LINK */}
      <img src={flags.svg} alt={name.common} />

      <div className="card__body">
        <h3>{name.common}</h3>
        <p>Population: {population}</p>
        <p>Region: {region}</p>
        <p>Capital: {capital?.[0]}</p>

        <button
          className={`fav-btn ${isSaved ? "fav-btn--saved" : ""}`}
          onClick={handleFavourite}
        >
          {isSaved ? "♥ Saved" : "♡ Save"}
        </button>
      </div>
    </Link>
  );
}

export default CountryCard;