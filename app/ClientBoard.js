'use client'
import { useState } from 'react';
import { createCharacter, runBattle } from './actions';

export default function ClientBoard({ characters, battles }) {
  const [filtro, setFiltro] = useState('Todos');
  const filtrados = characters.filter(c => filtro === 'Todos' ? true : c.type === filtro);

  const inputStyle = { padding: '8px', background: 'white', color: 'black', border: '1px solid #ccc', borderRadius: '4px' };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      
      <section style={{ background: 'rgba(34, 34, 34, 0.9)', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.5)' }}>
        <h2>🛠️ Crear Personaje</h2>
        <form action={createCharacter} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input name="name" placeholder="Nombre" required style={inputStyle}/>
          <select name="type" style={inputStyle}>
            <option value="Zombie">Zombie</option>
            <option value="Robot">Robot</option>
          </select>
          <input name="health" type="number" placeholder="Vida" required style={{...inputStyle, width: '80px'}} />
          <input name="attack" type="number" placeholder="Atq" required style={{...inputStyle, width: '80px'}} />
          <input name="defense" type="number" placeholder="Def" required style={{...inputStyle, width: '80px'}} />
          <input name="speed" type="number" placeholder="Vel" required style={{...inputStyle, width: '80px'}} />
          <button type="submit" style={{ padding: '8px 15px', background: '#00d1b2', color: 'black', cursor: 'pointer', fontWeight: 'bold', borderRadius: '4px', border: 'none' }}>Crear</button>
        </form>
      </section>

      <section style={{ background: 'rgba(34, 34, 34, 0.9)', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h2>📋 Personajes ({filtrados.length})</h2>
          <select onChange={(e) => setFiltro(e.target.value)} style={inputStyle}>
            <option value="Todos">Todos</option>
            <option value="Zombie">Zombies</option>
            <option value="Robot">Robots</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '15px' }}>
          {filtrados.map(c => (
            <div key={c.id} style={{ border: `2px solid ${c.type === 'Zombie' ? '#ff4757' : '#1e90ff'}`, background: 'rgba(0,0,0,0.5)', padding: '10px', borderRadius: '8px', width: '200px' }}>
              <h3 style={{ margin: '0 0 10px 0' }}>{c.name}</h3>
              <p style={{ margin: '2px' }}>❤️ HP: {c.health} | ⚔️ Atk: {c.attack}</p>
              <p style={{ margin: '2px' }}>🛡️ Def: {c.defense} | ⚡ Vel: {c.speed}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: 'rgba(60, 0, 0, 0.9)', padding: '20px', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 4px 8px rgba(0,0,0,0.5)' }}>
        <h2>⚔️ Simular Batalla</h2>
        <form action={runBattle} style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <select name="char1" required style={{...inputStyle, flex: 1}}>
            <option value="">Luchador 1</option>
            {characters.map(c => <option key={c.id} value={c.id}>{c.name} ({c.type})</option>)}
          </select>
          <strong style={{ color: '#ff4757', fontSize: '24px', textShadow: '2px 2px #000' }}>VS</strong>
          <select name="char2" required style={{...inputStyle, flex: 1}}>
            <option value="">Luchador 2</option>
            {characters.map(c => <option key={c.id} value={c.id}>{c.name} ({c.type})</option>)}
          </select>
          <button type="submit" style={{ padding: '10px 20px', background: '#ff4757', color: 'white', cursor: 'pointer', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>¡PELEAR!</button>
        </form>
      </section>

      <section style={{ background: 'rgba(34, 34, 34, 0.9)', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.5)' }}>
        <h2>🏆 Historial</h2>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '1px solid #555' }}><th>ID</th><th>Ganador</th><th>Turnos</th></tr></thead>
          <tbody>
            {battles.map(b => {
              const winner = characters.find(c => c.id === b.winner_id);
              return (
                <tr key={b.id} style={{ borderBottom: '1px solid #333' }}>
                  <td style={{ padding: '8px 0' }}>#{b.id}</td><td style={{ color: '#00d1b2', fontWeight: 'bold' }}>{winner ? winner.name : `ID: ${b.winner_id}`}</td><td>{b.turns}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}