export default {
  async fetch(request, env) {
    const cors = {"Access-Control-Allow-Origin": "https://reelhousedz.github.io"};
    const url = new URL(request.url);
    const ok = /^\/(search\/multi|trending\/(all|movie|tv)\/week|(movie|tv)\/\d+\/watch\/providers)$/;
    if (request.method !== "GET" || !ok.test(url.pathname))
      return new Response("Not found", {status: 404, headers: cors});
    const target = new URL("https://api.themoviedb.org/3" + url.pathname);
    for (const k of ["query", "language"])
      if (url.searchParams.has(k)) target.searchParams.set(k, url.searchParams.get(k));
    target.searchParams.set("api_key", env.TMDB_KEY);
    const r = await fetch(target);
    return new Response(r.body, {status: r.status, headers: {...cors, "Content-Type": "application/json"}});
  }
};
