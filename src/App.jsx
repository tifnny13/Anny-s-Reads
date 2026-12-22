import { useState } from 'react';
import { SeccionBuscar } from './components/seccionBuscar';

function App() {
  const [librosLeidos, setLibrosLeidos] = useState([]);
  const [opinionesPublicas, setOpinionesPublicas] = useState([]);

  const manejarGuardarLectura = ({ libro, rating, opinion }) => {
    // 1. Evitar duplicados en leídos
    if (librosLeidos.some((l) => l.id === libro.id)) return;

    // 2. Guardar en libros leídos con su calificación
    setLibrosLeidos((prev) => [{ ...libro, rating }, ...prev]);

    // 3. Si escribió opinión, agregarla también a las opiniones públicas
    if (opinion) {
      const nuevaOpinion = {
        id: Date.now(),
        usuario: 'Anny',
        titulo: libro.titulo,
        autor: libro.autor,
        portada: libro.portada,
        rating,
        comentario: opinion,
      };
      setOpinionesPublicas((prev) => [nuevaOpinion, ...prev]);
    }
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '900px', margin: '0 auto', padding: '1.5rem' }}>
      <h1 style={{ color: '#5c3d2e', marginBottom: '0.25rem' }}>Anny's Reads 📚</h1>
      <p style={{ color: '#666', marginTop: 0 }}>
        Libros leídos: <strong>{librosLeidos.length}</strong> | Opiniones publicadas: <strong>{opinionesPublicas.length}</strong>
      </p>

      <SeccionBuscar
        librosLeidos={librosLeidos}
        onGuardarLectura={manejarGuardarLectura}
      />
    </div>
  );
}

export default App;