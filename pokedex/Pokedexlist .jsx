import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // si no usas react-router, ver nota al final del archivo
import './pokedex.css';

const PAGE_SIZE = 18;

function PokedexList() {
  const [pokemonList, setPokemonList] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch(`https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${offset}`)
      .then((res) => res.json())
      .then((data) => {
        // La lista básica no trae sprite ni id directo, así que enriquecemos cada item
        const withDetails = data.results.map((p) => {
          const id = p.url.split('/').filter(Boolean).pop();
          return {
            name: p.name,
            id,
            sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
          };
        });
        setPokemonList(withDetails);
        setLoading(false);
      });
  }, [offset]);

  const page = Math.floor(offset / PAGE_SIZE) + 1;

  return (
    <div className="pokedex-shell">
      <div className="pokedex-lights">
        <div className="light-main" />
        <div className="light-small red" />
        <div className="light-small yellow" />
        <div className="light-small green" />
      </div>
      <h1 className="pokedex-title">POKÉDEX — LISTA NACIONAL</h1>

      <div className="pokedex-screen">
        <div className="screen-label">
          {loading ? 'CARGANDO DATOS...' : `MOSTRANDO ${offset + 1}–${offset + pokemonList.length}`}
        </div>

        <div className="pokemon-grid">
          {pokemonList.map((p) => (
            <button
              key={p.id}
              className="pokemon-tile"
              onClick={() => navigate(`/pokemon/${p.name}`)}
            >
              <img src={p.sprite} alt={p.name} />
              <div className="pokemon-id">#{String(p.id).padStart(3, '0')}</div>
              <div className="pokemon-name">{p.name}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="pokedex-controls">
        <button
          className="dpad-btn"
          disabled={offset === 0}
          onClick={() => setOffset((o) => Math.max(0, o - PAGE_SIZE))}
        >
          ◀ ATRÁS
        </button>
        <span className="page-readout">PÁG. {String(page).padStart(2, '0')}</span>
        <button
          className="dpad-btn"
          onClick={() => setOffset((o) => o + PAGE_SIZE)}
        >
          SIGUIENTE ▶
        </button>
      </div>
    </div>
  );
}

export default PokedexList;

/*
  NOTA — si tu proyecto NO usa react-router-dom:
  1) instala: npm install react-router-dom
  2) en tu App.jsx envuelve las rutas así:

     import { BrowserRouter, Routes, Route } from 'react-router-dom';
     import PokedexList from './PokedexList';
     import PokemonDetail from './PokemonDetail';

     <BrowserRouter>
       <Routes>
         <Route path="/" element={<PokedexList />} />
         <Route path="/pokemon/:name" element={<PokemonDetail />} />
       </Routes>
     </BrowserRouter>

  Si prefieres NO agregar router, reemplaza `useNavigate`/`navigate(...)`
  por un estado local (selectedPokemon) en un componente padre que
  renderice condicionalmente <PokedexList> o <PokemonDetail>.
*/