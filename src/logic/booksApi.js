const BASE_URL = 'https://openlibrary.org/search.json';
const PORTADA_DEFAULT = 'https://via.placeholder.com/128x192?text=Sin+Portada';

export function normalizarLibro(doc) {
  return {
    id: doc.key, // Ej: "/works/OL12345W"
    titulo: doc.title || 'Título desconocido',
    autor: doc.author_name ? doc.author_name.join(', ') : 'Autor desconocido',
    portada: doc.cover_i
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
      : PORTADA_DEFAULT,
    categoria: doc.subject ? doc.subject[0] : '',
  };
}

export async function buscarLibrosEnApi(termino, maxResults = 10) {
  if (!termino.trim()) return [];
  const res = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(termino)}&limit=${maxResults}&fields=key,title,author_name,cover_i,subject`
  );
  const data = await res.json();
  return (data.docs || []).map(normalizarLibro);
}

export async function buscarPorConsulta(query, maxResults = 12) {
  const res = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(query)}&limit=${maxResults}&fields=key,title,author_name,cover_i,subject`
  );
  const data = await res.json();
  return (data.docs || []).map(normalizarLibro);
}