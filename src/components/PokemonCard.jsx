
import './PokemonCard.css';

function PokemonCard({ pokemon }) {
    return (
        <article className="pokemon-card">
            <h2>{pokemon.name}</h2>

            <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
            />

            <p>Moves: {pokemon.moves.length}</p>

            <p>Weight: {pokemon.weight}</p>

            <h3>Abilities:</h3>

            <ul>
                {pokemon.abilities.map((item) => (
                    <li key={item.ability.name}>
                        {item.ability.name}
                    </li>
                ))}
            </ul>
        </article>
    );
}

export default PokemonCard;
