import { useFavourites } from "../context/FavouritesContext";
import CountryCard from "../components/CountryCard";

function Favourites() {
  const { favourites } = useFavourites();

  return (
    <div className="favourites">
      <h2>Your Favourites</h2>

      {favourites.length === 0 && (
        <p className="page-status">
          No favourites yet
        </p>
      )}

      <div className="cards-grid">
        {favourites.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Favourites;