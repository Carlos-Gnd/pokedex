import { useState } from 'react'
import { usePokemon } from './hooks/usePokemon'
import type { Pokemon } from './hooks/usePokemon'
import { PokemonCard } from './components/PokemonCard'
import { LazyPokemonCard } from './components/LazyPokemonCard'
import { PokemonModal } from './components/PokemonModal'
import { SearchBar } from './components/SearchBar'
import './App.css'

function App() {
  const { initialPokemon, filteredEntries, query, setQuery, loading, error, fetchDetails } = usePokemon(50)
  const [selected, setSelected] = useState<Pokemon | null>(null)

  const isSearching = query.trim().length > 0
  const entriesToShow = isSearching ? filteredEntries : []

  return (
    <div className="app">
      <header>
        <h1>Pokédex</h1>
        <SearchBar value={query} onChange={setQuery} />
        {isSearching && (
          <p className="search-status">
            {filteredEntries.length} resultado{filteredEntries.length !== 1 && 's'}
          </p>
        )}
      </header>

      {loading && <p className="loading">Cargando Pokémon...</p>}
      {error && <p className="error">{error}</p>}

      {!isSearching && (
        <div className="grid">
          {initialPokemon.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onClick={() => setSelected(pokemon)}
            />
          ))}
        </div>
      )}

      {isSearching && (
        <div className="grid">
          {entriesToShow.map((entry) => (
            <LazyPokemonCard
              key={entry.name}
              entry={entry}
              fetchDetails={fetchDetails}
              onClick={(pokemon) => setSelected(pokemon)}
            />
          ))}
        </div>
      )}

      {!loading && !error && isSearching && filteredEntries.length === 0 && (
        <p className="loading">No se encontraron Pokémon</p>
      )}

      {selected && (
        <PokemonModal pokemon={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}

export default App
