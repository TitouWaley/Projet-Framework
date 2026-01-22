import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPokemonDetails } from "../services/api";
import { useFavorites } from "../context/FavoritesContext";

const PokemonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addFavorite, favorites } = useFavorites();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    // Cette fonction récupère maintenant le nom FRANÇAIS
    getPokemonDetails(id).then(setPokemon).catch(console.error);
  }, [id]);

  if (!pokemon) return <p style={{color: "white", textAlign: "center", marginTop: "50px"}}>Chargement...</p>;

  const isFav = favorites.some((fav) => fav.id === pokemon.id);
  const imageSrc = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default;

  const getStatColor = (value) => {
    if (value < 50) return "#ff5252";
    if (value < 80) return "#ffca28";
    return "#66bb6a";
  };

  return (
    <div style={{ padding: "20px" }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{background: "white", border:"none", padding:"10px 20px", borderRadius:"30px", fontWeight:"bold", cursor:"pointer", marginBottom:"20px"}}
      >
        ← Retour Pokedex
      </button>

      <div className="detail-card">
        <h1 style={{color: "#333", fontSize: "2.5rem", textTransform: "capitalize", margin: 0}}>
          {pokemon.name} <span style={{color: "#888", fontSize: "1.5rem"}}>#{pokemon.id}</span>
        </h1>
        
        {imageSrc && <img src={imageSrc} alt={pokemon.name} width="250" />}

        <div className="types-container">
          {pokemon.types?.map((t) => (
            <span key={t.type.name} className={`type-badge type-${t.type.name}`}>
              {t.type.name}
            </span>
          ))}
        </div>

        <div className="stats-container">
            <h3 style={{margin:"0 0 15px 0", color:"#444"}}>Statistiques</h3>
            {pokemon.stats?.map((stat) => (
                <div key={stat.stat.name} className="stat-row">
                    <div className="stat-name">
                        {stat.stat.name.replace('special-attack', 'Sp. Atk').replace('special-defense', 'Sp. Def')}
                    </div>
                    <div className="stat-bar-bg">
                        <div 
                            className="stat-bar-fill" 
                            style={{
                                width: `${Math.min(stat.base_stat, 100)}%`,
                                backgroundColor: getStatColor(stat.base_stat)
                            }}
                        ></div>
                    </div>
                    <div className="stat-value">{stat.base_stat}</div>
                </div>
            ))}
        </div>

        <button 
          onClick={() => addFavorite({ id: pokemon.id, name: pokemon.name, url: `https://pokeapi.co/api/v2/pokemon/${pokemon.id}/` })}
          disabled={isFav}
          style={{ 
            marginTop: "30px", 
            padding: "15px 30px", 
            background: isFav ? "#bdbdbd" : "#d32f2f", 
            color: "white", 
            border: "none", 
            borderRadius: "50px", 
            fontSize: "1.2rem", 
            fontWeight: "bold", 
            cursor: isFav ? "default" : "pointer", 
            width: "100%", 
            boxShadow: isFav ? "none" : "0 5px 15px rgba(211, 47, 47, 0.4)"
          }}
        >
          {isFav ? "Est dans l'équipe ✔" : "Ajouter à l'équipe ❤️"}
        </button>
      </div>
    </div>
  );
};

export default PokemonDetail;