
import { useState, useEffect } from 'react';
import './App.css';

function App() {
    const [pokemon, setPokemon] = useState(null);
    const [searchTerm, setSearchTerm] = useState('1');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchPokemon() {
            setLoading(true);
            setError('');

            try {
                const url = `https://pokeapi.co/api/v2/pokemon/${searchTerm}/`;

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error('Pokémon niet gevonden');
                }

                const data = await response.json();

                setPokemon(data);

            } catch (error) {
                setPokemon(null);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchPokemon();
    }, [searchTerm]);

    function handleSearch(event) {
        event.preventDefault();

        const search = event.target.elements.pokemon.value.trim();

        if (search) {
            setSearchTerm(search.toLowerCase());
            event.target.reset();
        }
    }

    function nextPokemon() {
        if (pokemon) {
            setSearchTerm(String(pokemon.id + 1));
        }
    }

    function previousPokemon() {
        if (pokemon && pokemon.id > 1) {
            setSearchTerm(String(pokemon.id - 1));
        }
    }

    return (
        <main className="container">
            <h1>Pokémon Explorer</h1>

            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    name="pokemon"
                    placeholder="Zoek Pokémon op naam of nummer"
                />

                <button type="submit">Zoeken</button>
            </form>

            {loading && <p>Pokémon wordt opgehaald...</p>}

            {error && <p className="error">{error}</p>}

            {pokemon && !loading && (
                <section className="pokemon-card">
                    <h2>{pokemon.name}</h2>

                    <img
                        src={pokemon.sprites.front_default}
                        alt={pokemon.name}
                    />

                    <p>ID: {pokemon.id}</p>
                    <p>Lengte: {pokemon.height / 10} m</p>
                    <p>Gewicht: {pokemon.weight / 10} kg</p>

                    <h3>Types</h3>

                    <div className="types">
                        {pokemon.types.map((item) => (
                            <span key={item.type.name}>
                {item.type.name}
              </span>
                        ))}
                    </div>

                    <div className="navigation">
                        <button
                            onClick={previousPokemon}
                            disabled={pokemon.id === 1}
                        >
                            Vorige
                        </button>

                        <button onClick={nextPokemon}>
                            Volgende
                        </button>
                    </div>
                </section>
            )}
        </main>
    );
}

export default App;
