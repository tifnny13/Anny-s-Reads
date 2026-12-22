import { useState } from 'react';
import { buscarLibrosEnApi } from '../logic/booksApi';
import { TarjetaLibro } from './tarjetaLibro';

export function SeccionBuscar({ librosLeidos, onGuardarLectura }) {
  const [busqueda, setBusqueda] = useState('');
  const [resultados, setResultados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [yaBusco, setYaBusco] = useState(false);

  const manejarBusqueda = async (e) => {
    e.preventDefault(); //Previene el comportamiento por defeccto del formulario
    if (!busqueda.trim()) return;

    setCargando(true);
    setYaBusco(true);
    try {
      const libros = await buscarLibrosEnApi(busqueda);
      setResultados(libros);
    } catch (error) {
      console.error('Error buscando libros:', error);
      setResultados([]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <section>
      <form onSubmit={manejarBusqueda} style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Escribe el título o autor de un libro..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          style={{ padding: '10px 20px', background: '#5c3d2e', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
        >
          Buscar
        </button>
      </form>


      {cargando && <p>Buscando...</p>}

      {!cargando && yaBusco && resultados.length === 0 && (
        <p style={{ color: '#666' }}>El libro no se encuentra. Intenta con otro título o autor.</p>
      )}

      {!cargando && resultados.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '1.2rem' }}>
          {resultados.map((libro) => (
            <TarjetaLibro
              key={libro.id}
              libro={libro}
              yaLeido={librosLeidos.some((l) => l.id === libro.id)}
              onGuardarLectura={onGuardarLectura}
            />
          ))}
        </div>
      )}
    </section>
  );
}