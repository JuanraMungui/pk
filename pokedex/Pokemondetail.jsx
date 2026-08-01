import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './pokedex.css';

const STAT_LABELS = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SP.ATK',
  'special-defense': 'SP.DEF',
  speed: 'SPD',
};

function PokemonDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then(setPokemon);
  }, [name]);

  if (!pokemon) {
    return (
      <div className="pokedex-shell">
        <div className="pokedex-screen">
          <div className="screen-label">CARGANDO DATOS...</div>
        </div>
      </div>
    );
  }

  const sprite =
    pokemon.sprites.other?.['official-artwork']?.front_default ||
    pokemon.sprites.front_default;

  return (
    <div className="pokedex-shell">
      <div className="pokedex-lights">
        <div className="light-main" />
        <div className="light-small red" />
        <div className="light-small yellow" />
        <div className="light-small green" />
      </div>
      <h1 className="pokedex-title">POKÉDEX — FICHA DE DATOS</h1>

      <div className="pokedex-screen">
        <div className="detail-layout">
          <div className="detail-sprite-box">
            <img src={sprite} alt={pokemon.name} />
          </div>

          <div>
            <div className="detail-name-row">
              <span className="detail-name">{pokemon.name}</span>
              <span className="detail-number">#{String(pokemon.id).padStart(3, '0')}</span>
            </div>

            <div style={{ marginBottom: 16 }}>
              {pokemon.types.map((t) => (
                <span
                  key={t.type.name}
                  className="type-badge"
                  style={{ background: `var(--type-${t.type.name})` }}
                >
                  {t.type.name}
                </span>
              ))}
            </div>

            {pokemon.stats.map((s) => (
              <div className="stat-row" key={s.stat.name}>
                <span className="stat-label">{STAT_LABELS[s.stat.name] || s.stat.name}</span>
                <div className="stat-bar-track">
                  <div
                    className="stat-bar-fill"
                    style={{ width: `${Math.min(100, (s.base_stat / 180) * 100)}%` }}
                  />
                </div>
                <span className="stat-value">{s.base_stat}</span>
              </div>
            ))}

            <div style={{ marginTop: 14, fontFamily: 'var(--font-mono)', color: 'var(--cream)', fontSize: 12 }}>
              Altura: {pokemon.height / 10} m &nbsp;·&nbsp; Peso: {pokemon.weight / 10} kg
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <a className="back-link" onClick={() => navigate(-1)} style={{ cursor: 'pointer' }}>
          ◀ VOLVER A LA LISTA
        </a>
      </div>
    </div>
  );
}

export default PokemonDetail;