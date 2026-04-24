# Pokédex

Aplicación web que consume la [PokéAPI](https://pokeapi.co/) para mostrar información completa de todos los Pokémon disponibles (más de 1300, todas las generaciones).

## Características

- **Catálogo inicial**: muestra los primeros 50 Pokémon con imagen oficial, tipos y estadísticas básicas.
- **Búsqueda instantánea**: filtra entre todos los Pokémon de la API en tiempo real, sin esperas. Los resultados se cargan bajo demanda con carga diferida (lazy loading).
- **Vista de detalle**: al hacer click en cualquier tarjeta se abre un modal con toda la información del Pokémon:
  - Imagen oficial en alta resolución
  - Descripción (en español cuando está disponible)
  - Tipos con colores representativos
  - Estadísticas base con barras visuales (HP, Ataque, Defensa, Atq. Especial, Def. Especial, Velocidad)
  - Habilidades (incluidas las ocultas)
  - Lista completa de movimientos
  - Altura, peso, experiencia base, hábitat y generación
- **Caché en memoria**: los datos de cada Pokémon se guardan en memoria para evitar peticiones repetidas a la API.
- **Interfaz responsive**: diseño con grid adaptable, tema oscuro y tarjetas con gradiente basado en el tipo principal del Pokémon.

## Tecnologías

- React 19
- TypeScript
- Vite 8
- PokéAPI v2

## Instalación

```bash
pnpm install
```

## Uso

```bash
# Servidor de desarrollo con HMR
pnpm dev

# Build de producción
pnpm build

# Previsualizar build de producción
pnpm preview

# Linter
pnpm lint
```

## Estructura del proyecto

```
src/
├── main.tsx                     # Punto de entrada
├── App.tsx                      # Componente raíz, gestión de búsqueda y modal
├── App.css                      # Estilos globales (grid, cards, modal)
├── index.css                    # Reset y variables base
├── hooks/
│   └── usePokemon.ts            # Hook principal: carga, búsqueda, caché y tipos
└── components/
    ├── PokemonCard.tsx           # Tarjeta de Pokémon con tipo, imagen y stats
    ├── LazyPokemonCard.tsx       # Wrapper que carga detalles bajo demanda
    ├── PokemonModal.tsx          # Modal con información completa del Pokémon
    └── SearchBar.tsx             # Barra de búsqueda controlada
```

## API

Todos los datos provienen de [PokéAPI v2](https://pokeapi.co/docs/v2):

- `GET /pokemon?limit=1500` — lista completa de nombres (carga inicial)
- `GET /pokemon/{id or name}` — detalles de un Pokémon (sprites, stats, moves, abilities)
- `GET /pokemon-species/{id}` — datos de especie (descripción, hábitat, generación)
