import { useEffect, useState } from "react";
import type { Pokemon, PokemonSpecies } from "../hooks/usePokemon";
import { fetchSpecies } from "../hooks/usePokemon";
import { TYPE_COLORS } from "../constants/typeColors";
import type { CSSProperties } from "react";

interface PokemonModalProps {
  pokemon: Pokemon;
  onClose: () => void;
}

type ModalStyle = CSSProperties & { "--modal-color": string };

export function PokemonModal({ pokemon, onClose }: PokemonModalProps) {
  const [species, setSpecies] = useState<PokemonSpecies | null>(null);

  useEffect(() => {
    fetchSpecies(pokemon.id).then(setSpecies).catch(() => {});
  }, [pokemon.id]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const types = pokemon.types.map((t) => t.type.name);
  const mainColor = TYPE_COLORS[types[0]] ?? "#bcaaa4";
  const sprite =
    pokemon.sprites.other["official-artwork"].front_default ??
    pokemon.sprites.front_default ??
    "";

  const description = species?.flavor_text_entries
    .find((e) => e.language.name === "es")?.flavor_text
    ?? species?.flavor_text_entries
    .find((e) => e.language.name === "en")?.flavor_text
    ?? "";

  const genus = species?.genera
    .find((g) => g.language.name === "es")?.genus
    ?? species?.genera
    .find((g) => g.language.name === "en")?.genus
    ?? "";

  const modalStyle: ModalStyle = { "--modal-color": mainColor };

  const statLabels: Record<string, string> = {
    hp: "HP",
    attack: "Ataque",
    defense: "Defensa",
    "special-attack": "Atq. Esp.",
    "special-defense": "Def. Esp.",
    speed: "Velocidad",
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={modalStyle}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        {/* Header */}
        <div className="modal-header">
          <img src={sprite} alt={pokemon.name} className="modal-sprite" />
          <div className="modal-title">
            <span className="modal-id">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
            <h2>{pokemon.name}</h2>
            {genus && <span className="modal-genus">{genus}</span>}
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
          </div>
        </div>

        {/* Descripcion */}
        {description && (
          <p className="modal-description">
            {description.replace(/\f|\n/g, " ")}
          </p>
        )}

        {/* Info basica */}
        <div className="modal-info-grid">
          <div className="modal-info-item">
            <span className="modal-info-label">Altura</span>
            <span className="modal-info-value">{(pokemon.height / 10).toFixed(1)} m</span>
          </div>
          <div className="modal-info-item">
            <span className="modal-info-label">Peso</span>
            <span className="modal-info-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
          </div>
          <div className="modal-info-item">
            <span className="modal-info-label">Exp. base</span>
            <span className="modal-info-value">{pokemon.base_experience ?? "—"}</span>
          </div>
          {species?.habitat && (
            <div className="modal-info-item">
              <span className="modal-info-label">Hábitat</span>
              <span className="modal-info-value">{species.habitat.name}</span>
            </div>
          )}
          {species?.generation && (
            <div className="modal-info-item">
              <span className="modal-info-label">Generación</span>
              <span className="modal-info-value">
                {species.generation.name.replace("generation-", "").toUpperCase()}
              </span>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="modal-section">
          <h3>Estadísticas base</h3>
          <div className="modal-stats">
            {pokemon.stats.map((s) => (
              <div key={s.stat.name} className="modal-stat-row">
                <span className="stat-name">
                  {statLabels[s.stat.name] ?? s.stat.name}
                </span>
                <span className="stat-value">{s.base_stat}</span>
                <div className="stat-bar-bg">
                  <div
                    className="stat-bar-fill"
                    style={{
                      width: `${Math.min((s.base_stat / 255) * 100, 100)}%`,
                      backgroundColor: mainColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Habilidades */}
        <div className="modal-section">
          <h3>Habilidades</h3>
          <div className="modal-abilities">
            {pokemon.abilities.map((a) => (
              <span
                key={a.ability.name}
                className={`ability-badge ${a.is_hidden ? "hidden-ability" : ""}`}
              >
                {a.ability.name.replace("-", " ")}
                {a.is_hidden && <small> (oculta)</small>}
              </span>
            ))}
          </div>
        </div>

        {/* Movimientos */}
        <div className="modal-section">
          <h3>Movimientos ({pokemon.moves.length})</h3>
          <div className="modal-moves">
            {pokemon.moves.map((m) => (
              <span key={m.move.name} className="move-badge">
                {m.move.name.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
