export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/fotos/')) {
      const name = decodeURIComponent(url.pathname.slice('/fotos/'.length));
      const object = await env.BUCKET.get(name);

      if (!object) {
        return new Response('No encontrado', { status: 404 });
      }

      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');

      return new Response(object.body, { headers });
    }

    return env.ASSETS.fetch(request);
  },
};