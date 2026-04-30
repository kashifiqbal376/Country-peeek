import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CountryPage from "./pages/CountryPage";
import Favourites from "./pages/Favourites";
import NotFound from "./pages/NotFound";
import Header from "./components/Header";

import { ThemeProvider } from "./context/ThemeContext";
import { FavouritesProvider } from "./context/FavouritesContext";

import "./styles/App.css";

function App() {
  return (
    <ThemeProvider>
      <FavouritesProvider>
        <Router>
          <Header />

          <main className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/country/:code" element={<CountryPage />} />
              <Route path="/favourites" element={<Favourites />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </Router>
      </FavouritesProvider>
    </ThemeProvider>
  );
}

export default App;