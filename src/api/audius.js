const API_BASE_URL = 'https://api.audius.co/v1'
const MAX_TRACKS = 10

export const SEARCH_QUERY = import.meta.env.VITE_AUDIUS_SEARCH_QUERY?.trim() || 'lofi'

export async function searchAudiusTracks({ signal } = {}) {
  const url = new URL(`${API_BASE_URL}/tracks/search`)
  url.searchParams.set('query', SEARCH_QUERY)
  url.searchParams.set('limit', String(MAX_TRACKS))

  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Audius search failed (${response.status}). Please try again.`)
  }

  const payload = await response.json()
  if (!Array.isArray(payload.data)) {
    throw new Error('Audius returned an unexpected search response.')
  }

  return payload.data
    .filter((track) => track.is_streamable === true && track.is_available !== false && (track.id || track.track_id))
    .slice(0, MAX_TRACKS)
    .map((track) => ({
      id: String(track.id ?? track.track_id),
      title: track.title || 'Untitled track',
      artist: track.user?.name || track.user?.handle || 'Unknown artist',
      genre: track.genre || 'Audius track',
      duration: Number.isFinite(track.duration) ? track.duration : 0,
      artwork:
        track.artwork?.['480x480'] ||
        track.artwork?.['1000x1000'] ||
        track.artwork?.['150x150'] ||
        null,
    }))
}

export function getTrackStreamUrl(trackId) {
  return `${API_BASE_URL}/tracks/${encodeURIComponent(trackId)}/stream`
}
