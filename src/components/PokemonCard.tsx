import type { CSSProperties } from "react";
import type { Pokemon } from "../hooks/usePokemon";
import { TYPE_COLORS } from "../constants/typeColors";

interface PokemonCardProps {
  pokemon: Pokemon;
  onClick?: () => void;
}

type PokemonCardStyle = CSSProperties & { "--card-color": string };

export function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
  const types = pokemon.types.map((t) => t.type.name);
  const mainColor = TYPE_COLORS[types[0]] ?? "#bcaaa4";
  const sprite =
    pokemon.sprites.other["official-artwork"].front_default ??
    pokemon.sprites.front_default ??
    "";
  const cardStyle: PokemonCardStyle = { "--card-color": mainColor };

  return (
    <div className="pokemon-card" style={cardStyle} onClick={onClick}>
      <span className="pokemon-id">#{String(pokemon.id).padStart(3, "0")}</span>
      <img src={sprite} alt={pokemon.name} />
      <h2>{pokemon.name}</h2>
      <div className="types">
        {types.map((type) => (
          <span
            key={type}
            className="type-badge"
            style={{ backgroundColor: TYPE_COLORS[type] ?? "#bcaaa4" }}
          >
            {type}
          </span>
        ))}
      </div>
      <div className="stats">
        <span>HP {pokemon.stats[0].base_stat}</span>
        <span>ATK {pokemon.stats[1].base_stat}</span>
        <span>DEF {pokemon.stats[2].base_stat}</span>
      </div>
    </div>
  );
}
