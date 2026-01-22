import { Link } from "react-router-dom";

function PokemonCard({ pokemon }) {
  const id = pokemon.url.split("/").filter(Boolean).pop();
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <div className="card">
      <img src={imageUrl} alt={pokemon.name} />
      <h3>{pokemon.name}</h3>
      <Link to={`/pokemon/${id}`}>Fiche Info</Link>
    </div>
  );
}

export default PokemonCard;