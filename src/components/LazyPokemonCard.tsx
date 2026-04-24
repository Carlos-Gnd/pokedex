import { useState, useEffect } from "react";
import type { Pokemon, PokemonEntry } from "../hooks/usePokemon";
import { PokemonCard } from "./PokemonCard";

interface LazyPokemonCardProps {
  entry: PokemonEntry;
  fetchDetails: (entry: PokemonEntry) => Promise<Pokemon>;
  onClick: (pokemon: Pokemon) => void;
}

export function LazyPokemonCard({ entry, fetchDetails, onClick }: LazyPokemonCardProps) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchDetails(entry).then((p) => {
      if (!cancelled) setPokemon(p);
    });
    return () => { cancelled = true; };
  }, [entry, fetchDetails]);

  if (!pokemon) {
    return (
      <div className="pokemon-card pokemon-card-loading">
        <span className="pokemon-card-placeholder">{entry.name}</span>
      </div>
    );
  }

  return <PokemonCard pokemon={pokemon} onClick={() => onClick(pokemon)} />;
}
