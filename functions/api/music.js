// Per worker, reuse the access token and briefly share playback between visitors.
let session;

async function spotify(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const error = new Error("Spotify request failed");
    error.status = response.status;
    error.retry = Number(response.headers.get("Retry-After")) || 60;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

export async function onRequestGet({ env }) {
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = env;
  const reply = (body, status = 200, headers = {}) =>
    Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
  if (!id || !refresh) return reply(null);
  if (session?.id !== id || session.refresh !== refresh) session = { id, refresh };
  const state = session;
  const limited = () => reply(null, 429, {
    "Retry-After": String(Math.max(1, Math.ceil((state.retryAt - Date.now()) / 1000))),
  });
  if (state.retryAt > Date.now()) return limited();
  if (state.freshUntil > Date.now()) return reply(state.song);

  try {
    if (!state.token || Date.now() >= state.expires) {
      const auth = await spotify("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: secret ? { Authorization: "Basic " + btoa(id + ":" + secret) } : {},
        body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh, ...(!secret && { client_id: id }) }),
      });
      state.token = auth.access_token;
      state.expires = Date.now() + (auth.expires_in - 60) * 1000;
    }
    const get = path => spotify("https://api.spotify.com/v1/me/player/" + path, {
      headers: { Authorization: "Bearer " + state.token },
    });
    const current = await get("currently-playing");
    const active = current?.item?.type === "track";
    const track = active ? current.item : (await get("recently-played?limit=1"))?.items?.[0]?.track;
    if (!track?.external_urls?.spotify) return reply(null);
    const playing = active && current.is_playing;
    const remaining = playing && current.progress_ms != null
      ? track.duration_ms - current.progress_ms : null;
    state.song = {
      label: playing ? "Now playing" : active ? "Paused" : "Last played",
      title: track.name,
      artist: track.artists.map(a => a.name).join(", "),
      cover: track.album.images.findLast(image => image.width >= 192)?.url ?? track.album.images[0]?.url,
      url: track.external_urls.spotify,
    };
    state.freshUntil = Date.now() + (remaining > 0 ? Math.min(4000, remaining) : 4000);
    return reply(state.song);
  } catch (error) {
    if (error.status === 401) state.token = null;
    if (error.status === 429) {
      state.retryAt = Date.now() + error.retry * 1000;
      return limited();
    }
    return reply(null, 502);
  }
}
