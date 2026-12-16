
import { useState, useEffect } from 'react';
import PokemonCard from './components/PokemonCard';
import './App.css';

function App() {
    const [pokemonList, setPokemonList] = useState([]);
    const [offset, setOffset] = useState(0);
    const [totalPokemon, setTotalPokemon] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const limit = 20;
    useEffect(() => {
        const controller = new AbortController();

        async function fetchPokemon() {
            setLoading(true);
            setError('');

            try {
                const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=20`;

                const response = await fetch(url, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error('Kan Pokémon niet ophalen.');
                }

                const data = await response.json();

                setTotalPokemon(data.count);

                const pokemonDetails = await Promise.all(
                    data.results.map(async (pokemon) => {
                        const response = await fetch(pokemon.url, {
                            signal: controller.signal,
                        });

                        if (!response.ok) {
                            throw new Error('Kan Pokémongegevens niet ophalen.');
                        }

                        return response.json();
                    })
                );

                setPokemonList(pokemonDetails);

            } catch (error) {
                if (error.name !== 'AbortError') {
                    setError(error.message);
                    setPokemonList([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchPokemon();

        return () => {
            controller.abort();
        };

    }, [offset]);

    function handleNext() {
        setOffset((currentOffset) => currentOffset + limit);
    }

    function handlePrevious() {
        setOffset((currentOffset) => currentOffset - limit);
    }

    return (
        <main className="container">
            <h1>Pokémon Explorer</h1>

            {loading && <p>Pokémon worden opgehaald...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <section className="pokemon-grid">
                    {pokemonList.map((pokemon) => (
                        <PokemonCard
                            key={pokemon.id}
                            pokemon={pokemon}
                        />
                    ))}
                </section>
            )}

            <nav className="pagination">
                <button
                    onClick={handlePrevious}
                    disabled={loading || offset === 0}
                >
                    Vorige
                </button>

                <button
                    onClick={handleNext}
                    disabled={loading || offset + limit >= totalPokemon}
                >
                    Volgende
                </button>
            </nav>
        </main>
    );
}

export default App;
