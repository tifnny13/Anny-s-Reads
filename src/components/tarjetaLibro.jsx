import { useState } from 'react';

export function TarjetaLibro({ libro, yaLeido, onGuardarLectura }) {
  const [abierto, setAbierto] = useState(false);
  const [rating, setRating] = useState(5);
  const [opinion, setOpinion] = useState('');

  const manejarConfirmar = (e) => {
    e.preventDefault();
    onGuardarLectura({
      libro,
      rating,
      opinion: opinion.trim(),
    });
    setAbierto(false);
    setOpinion('');
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #e5dfd9', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'center' }}>
      <div>
        <img src={libro.portada} alt={libro.titulo} style={{ height: '160px', objectFit: 'cover', borderRadius: '4px' }} />
        <h4 style={{ margin: '10px 0 4px', fontSize: '14px' }}>{libro.titulo}</h4>
        <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>{libro.autor}</p>
      </div>

      {/* Si ya está leído, mostramos etiqueta verde */}
      {yaLeido ? (
        <div style={{ marginTop: '10px', padding: '8px', background: '#d4edda', color: '#155724', borderRadius: '6px', fontSize: '12px', fontWeight: '600' }}>
          ✓ En tus leídos
        </div>
      ) : !abierto ? (
        /* Botón inicial para abrir calificación y opinión */
        <button
          onClick={() => setAbierto(true)}
          style={{ marginTop: '10px', padding: '8px', background: '#5c3d2e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
        >
          + Ya lo leí
        </button>
      ) : (
        /* Formulario desplegable de estrellas + opinión pública */
        <form onSubmit={manejarConfirmar} style={{ marginTop: '10px', textAlign: 'left', borderTop: '1px solid #eee', paddingTop: '8px' }}>
          <div style={{ marginBottom: '6px', textAlign: 'center' }}>
            {[1, 2, 3, 4, 5].map((estrella) => (
              <span
                key={estrella}
                onClick={() => setRating(estrella)}
                style={{ cursor: 'pointer', fontSize: '20px', color: estrella <= rating ? '#f5a623' : '#ccc' }}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            placeholder="Tu opinión pública sobre este libro..."
            value={opinion}
            onChange={(e) => setOpinion(e.target.value)}
            rows={2}
            style={{ width: '100%', boxSizing: 'border-box', padding: '6px', fontSize: '12px', borderRadius: '6px', border: '1px solid #ccc', fontFamily: 'inherit', marginBottom: '6px' }}
          />

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="submit"
              style={{ flex: 1, padding: '6px', background: '#5c3d2e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
            >
              Guardar
            </button>
            <button
              type="button"
              onClick={() => setAbierto(false)}
              style={{ padding: '6px 8px', background: '#ede7e1', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}
            >
              ✕
            </button>
          </div>
        </form>
      )}
    </div>
  );
}