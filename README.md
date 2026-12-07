# Sonora

A responsive React music player that searches Audius and streams playable catalog tracks with the documented Audius stream endpoint.

## Run locally

1. Install Node.js (version 20.19+ or 22.12+ for the installed Vite version).
2. Install dependencies with `npm install`.
3. Optional: copy `.env.example` to `.env` and set `VITE_AUDIUS_SEARCH_QUERY`.
4. Start the development server with `npm run dev`, then open the local URL printed by Vite.

Use `npm run build` to create a production build and `npm run lint` to check the source.

## Search query

The app loads up to 10 results for `lofi` by default. Change `VITE_AUDIUS_SEARCH_QUERY` in `.env` to any Audius catalog search term (for example, `VITE_AUDIUS_SEARCH_QUERY=jazz`), then restart the Vite server. The playlist only includes results Audius marks as streamable.

## API and credentials

Search requests use `GET https://api.audius.co/v1/tracks/search`; playback uses `GET https://api.audius.co/v1/tracks/{track_id}/stream` directly from the single HTML audio element. The app does not download or host audio files. If artwork is unavailable, the player shows a placeholder. Stream errors are surfaced so another result can be selected.

Audius documents read-only access without credentials; an API key is optional for higher rate limits. No key is required for this app. Never put a secret in a `VITE_` variable, since Vite exposes those values to browser code. If you later need an API key, keep it in a server-side environment variable and make API requests through a backend proxy.

Refer to the [Audius API documentation](https://docs.audius.co/api/) and follow its current usage requirements.
