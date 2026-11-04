// Géneros que ofrece la API de Audius (valor exacto del campo `genre` de cada pista).
// Audius no publica un endpoint con la lista, pero /v1/tracks/trending?genre=<nombre> solo devuelve
// pistas de ese género; los 51 nombres de abajo se comprobaron así contra api.audius.co.
export const GENEROS_AUDIUS = [
  "Electronic", "Rock", "Metal", "Alternative", "Hip-Hop/Rap", "Experimental", "Punk", "Folk", "Pop", "Ambient",
  "Soundtrack", "World", "Jazz", "Acoustic", "Funk", "R&B/Soul", "Devotional", "Classical", "Reggae", "Podcasts",
  "Country", "Spoken Word", "Comedy", "Blues", "Kids", "Audiobooks", "Latin", "Lo-Fi", "Hyperpop", "Dancehall",
  "Techno", "Trap", "House", "Tech House", "Deep House", "Disco", "Electro", "Jungle", "Progressive House",
  "Hardstyle", "Glitch Hop", "Trance", "Future Bass", "Future House", "Tropical House", "Downtempo",
  "Drum & Bass", "Dubstep", "Jersey Club", "Vaporwave", "Moombahton",
];

export const esGeneroAudius = (nombre) =>
  GENEROS_AUDIUS.some((g) => g.toLowerCase() === String(nombre ?? "").trim().toLowerCase());
