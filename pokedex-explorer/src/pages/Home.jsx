import { useEffect, useState } from "react";
import { getPokemons } from "../services/api";
import PokemonCard from "../components/PokemonCard";

function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    getPokemons()
      .then(data => setPokemons(data.results))
      .catch(err => setError(err.message));
  }, []);

  const filtered = pokemons.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (error) return <p style={{color: "white", textAlign: "center"}}>{error}</p>;

  return (
    <>
      <h1>Pokédex Kalos (Y)</h1>
      <div className="search-container">
        <input
          className="search-input"
          type="text"
          placeholder="Rechercher un Pokémon (ex: Grenousse)..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="pokemon-list">
        {filtered.map((p) => (
          <PokemonCard key={p.name} pokemon={p} />
        ))}
      </div>
    </>
  );
}

export default Home;