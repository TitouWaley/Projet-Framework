import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

const Navbar = () => {
  const { favorites } = useFavorites();
  
  return (
    <nav className="navbar">
      <div className="nav-content">
        <div className="pokedex-light"></div>
        
        <div className="nav-band">
          <Link to="/" className="nav-button btn-home">
            🏠 Kalos
          </Link>
          <Link to="/favorites" className="nav-button btn-fav">
            ⭐ Équipe ({favorites.length})
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;