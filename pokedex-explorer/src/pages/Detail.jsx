import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPokemonById } from "../services/api";

function Detail() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getPokemonById(id)
      .then(data => setPokemon(data))
      .catch(err => setError(err.message));
  }, [id]);

  function addToFavorites() {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favs.find(p => p.id === pokemon.id)) {
      favs.push({ id: pokemon.id, name: pokemon.name });
      localStorage.setItem("favorites", JSON.stringify(favs));
    }
  }

  if (error) return <p>{error}</p>;
  if (!pokemon) return <p>Chargement...</p>;

  return (
    <>
      <h1>{pokemon.name}</h1>
      <img src={pokemon.sprites.front_default} />
      <button onClick={addToFavorites}>Ajouter aux favoris</button>
    </>
  );
}

export default Detail;
