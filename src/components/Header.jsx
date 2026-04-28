import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <h1 className="header__title">CountryPeek</h1>

        <nav className="header__nav">
          <Link to="/" className="header__link">
            Home
          </Link>

          <Link to="/favourites" className="header__link">
            Favourites
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;