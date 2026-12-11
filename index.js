// Sert uniquement les fichiers statiques du site. Joignable par la liaison de service de l'intranet seulement.
export default {
  async fetch(req, env) {
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Méthode refusée.", { status: 405 });
    return env.ASSETS.fetch(req);
  }
};
