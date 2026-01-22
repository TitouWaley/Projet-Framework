import { useFavorites } from "../context/FavoritesContext";
import PokemonCard from "../components/PokemonCard";

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div>
      <h1 style={{color: "white", textShadow: "2px 2px 4px #000", textAlign: "center"}}>
        Mon Équipe ({favorites.length} / 6)
      </h1>
      
      {favorites.length === 0 ? (
        <div style={{textAlign: "center", color: "white", marginTop: "50px"}}>
            <h2>Votre équipe est vide !</h2>
            <p>Allez capturer des Pokémon sur la page d'accueil.</p>
        </div>
      ) : (
        <div 
          className="favorites-grid" 
          style={{
            display: "grid",
            // FORCE 3 COLONNES EXACTEMENT
            gridTemplateColumns: "repeat(3, 1fr)", 
            gap: "20px",
            padding: "20px",
            maxWidth: "1000px",
            margin: "0 auto"
          }}
        >
          {favorites.map((p) => (
            <div key={p.id} style={{position: "relative"}}>
               <PokemonCard pokemon={p} />
               <button 
                  onClick={() => removeFavorite(p.id)}
                  style={{
                    position: "absolute",
                    top: "-10px",
                    right: "-10px",
                    background: "#ff1744",
                    color: "white",
                    border: "3px solid white",
                    borderRadius: "50%",
                    width: "35px",
                    height: "35px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
                    zIndex: 10
                  }}
               >
                 X
               </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;