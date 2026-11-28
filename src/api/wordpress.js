// Base URL of the WordPress REST API.
// Can be overridden with the VITE_WP_API_URL environment variable (see .env.example),
// so the same frontend can point to any WordPress installation.
const API_BASE_URL =
  import.meta.env.VITE_WP_API_URL ?? "https://goonitalia.it/wp-json/wp/v2";

// Fetches the latest posts, including embedded data (featured image, author, terms).
export async function getPosts() {
  const response = await fetch(`${API_BASE_URL}/posts?_embed&per_page=100`);

  if (!response.ok) {
    throw new Error("Errore nel recupero degli articoli da WordPress");
  }

  return response.json();
}

// Fetches a single post by its slug. The REST API returns an array,
// so an empty array means the post does not exist.
export async function getPostBySlug(slug) {
  const response = await fetch(
    `${API_BASE_URL}/posts?_embed&slug=${encodeURIComponent(slug)}`
  );

  if (!response.ok) {
    throw new Error("Errore nel recupero dell'articolo da WordPress");
  }

  const postsData = await response.json();

  if (postsData.length === 0) {
    throw new Error("Articolo non trovato");
  }

  return postsData[0];
}
