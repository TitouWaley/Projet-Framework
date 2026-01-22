const BASE_URL = "https://pokeapi.co/api/v2";

// Récupère les Pokémon de Kalos (Gen 6) AVEC les noms français
export const getPokemons = async () => {
  try {
    // 1. On définit la plage d'IDs pour Kalos (650 à 721)
    const startId = 650;
    const count = 72;
    
    // 2. On crée un tableau d'appels API pour chaque espèce (pour avoir le nom FR)
    const promises = Array.from({ length: count }, (_, i) => {
      const id = startId + i;
      return fetch(`${BASE_URL}/pokemon-species/${id}`).then(res => res.json());
    });

    // 3. On attend que toutes les infos soient arrivées
    const speciesList = await Promise.all(promises);

    // 4. On formate les données pour notre application
    const results = speciesList.map(species => {
      const frName = species.names.find(n => n.language.name === "fr").name;
      return {
        name: frName, // Nom en Français !
        id: species.id,
        url: `${BASE_URL}/pokemon/${species.id}/`
      };
    });

    return { results };
  } catch (error) {
    throw error;
  }
};

// Récupère les détails ET le nom français
export const getPokemonDetails = async (id) => {
  try {
    // On lance les deux requêtes en parallèle (Infos stats + Infos nom/espèce)
    const [pokemonRes, speciesRes] = await Promise.all([
      fetch(`${BASE_URL}/pokemon/${id}`),
      fetch(`${BASE_URL}/pokemon-species/${id}`)
    ]);

    if (!pokemonRes.ok || !speciesRes.ok) throw new Error("Erreur API");

    const pokemon = await pokemonRes.json();
    const species = await speciesRes.json();

    // On remplace le nom anglais par le français
    pokemon.name = species.names.find(n => n.language.name === "fr").name;
    
    // On peut aussi récupérer le genre ou la description ici si on voulait
    
    return pokemon;
  } catch (error) {
    throw error;
  }
};