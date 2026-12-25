const API = 'https://api.audius.co/v1';
const APP = 'app_name=Wavely';

async function get(path) {
  const res = await fetch(`${API}${path}${path.includes('?') ? '&' : '?'}${APP}`);
  if (!res.ok) throw new Error('Could not load music');
  return (await res.json()).data;
}
const toTrack = (t) => ({ id: t.id, title: t.title, artist: t.user?.name ?? 'Unknown', art: t.artwork?.['480x480'] });

export const trending = async (genre) =>
  (await get(`/tracks/trending${genre ? `?genre=${encodeURIComponent(genre)}` : ''}`)).map(toTrack);
export const search = async (q) => (await get(`/tracks/search?query=${encodeURIComponent(q)}`)).map(toTrack);
export const byId = async (id) => toTrack(await get(`/tracks/${id}`));
export const streamUrl = (id) => `${API}/tracks/${id}/stream?${APP}`;
