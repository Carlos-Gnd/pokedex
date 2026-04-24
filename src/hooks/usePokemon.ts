import { useState, useEffect, useMemo } from "react";

const BASE_URL = "https://pokeapi.co/api/v2";

export interface PokemonType {
  type: { name: string };
}

export interface PokemonStat {
  base_stat: number;
  stat: { name: string };
}

export interface PokemonSprites {
  front_default: string | null;
  other: {
    "official-artwork": {
      front_default: string | null;
    };
  };
}

export interface PokemonAbility {
  ability: { name: string; url: string };
  is_hidden: boolean;
}

export interface PokemonMove {
  move: { name: string; url: string };
}

export interface Pokemon {
  id: number;
  name: string;
  types: PokemonType[];
  sprites: PokemonSprites;
  stats: PokemonStat[];
  height: number;
  weight: number;
  abilities: PokemonAbility[];
  moves: PokemonMove[];
  base_experience: number | null;
}

export interface PokemonEntry {
  name: string;
  url: string;
}

export interface PokemonSpecies {
  flavor_text_entries: { flavor_text: string; language: { name: string } }[];
  genera: { genus: string; language: { name: string } }[];
  evolution_chain: { url: string };
  habitat: { name: string } | null;
  generation: { name: string };
}

const detailCache = new Map<string, Pokemon>();

async function fetchDetails(entry: PokemonEntry): Promise<Pokemon> {
  const cached = detailCache.get(entry.name);
  if (cached) return cached;
  const res = await fetch(entry.url);
  if (!res.ok) throw new Error(`Error al obtener detalles de ${entry.name}`);
  const data = await res.json();
  detailCache.set(entry.name, data);
  return data;
}

export async function fetchSpecies(id: number): Promise<PokemonSpecies> {
  const res = await fetch(`${BASE_URL}/pokemon-species/${id}`);
  if (!res.ok) throw new Error("Error al obtener especie");
  return res.json();
}

export function usePokemon(initialCount: number = 50) {
  const [allEntries, setAllEntries] = useState<PokemonEntry[]>([]);
  const [initialPokemon, setInitialPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        const listRes = await fetch(`${BASE_URL}/pokemon?limit=1500`);
        if (!listRes.ok) throw new Error("Error al obtener la lista de Pokémon");
        const listData = await listRes.json();
        const entries: PokemonEntry[] = listData.results;
        setAllEntries(entries);

        const first = entries.slice(0, initialCount);
        const details = await Promise.all(first.map(fetchDetails));
        setInitialPokemon(details);
        setError(null);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        setError(message || "Ocurrió un error inesperado");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [initialCount]);

  // Filtro instantáneo sobre la lista de nombres
  const filteredEntries = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return allEntries.filter((e) => e.name.includes(q));
  }, [query, allEntries]);

  return {
    initialPokemon,
    filteredEntries,
    query,
    setQuery,
    loading,
    error,
    fetchDetails,
  };
}
