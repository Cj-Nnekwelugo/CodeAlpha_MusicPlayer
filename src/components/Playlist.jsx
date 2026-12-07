import Icon from './Icon.jsx'

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '—:——'
  const minutes = Math.floor(seconds / 60)
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

function Playlist({ tracks, activeIndex, isPlaying, loading, error, query, onSelect, onRetry }) {
  return (
    <aside className="playlist-card" aria-labelledby="playlist-heading" aria-busy={loading}>
      <div className="playlist-header">
        <div>
          <p className="eyebrow">AUDIOUS SEARCH</p>
          <h2 id="playlist-heading">For “{query}”<span className="playlist-count">{tracks.length}</span></h2>
        </div>
        <span className="playlist-duration">UP TO 10 TRACKS</span>
      </div>

      <div className="playlist-items" aria-live="polite">
        {loading && (
          <p className="playlist-message">
            <span className="loading-spinner" aria-hidden="true" />
            Searching Audius…
          </p>
        )}
        {!loading && error && (
          <div className="playlist-message playlist-error" role="alert">
            <p>{error}</p>
            <button className="retry-button" type="button" onClick={onRetry}>Try again</button>
          </div>
        )}
        {!loading && !error && tracks.length === 0 && (
          <p className="playlist-message">No streamable tracks found for this query.</p>
        )}
        {!loading && !error && tracks.map((track, index) => {
          const isActive = index === activeIndex
          return (
            <button
              className={`playlist-item ${isActive ? 'is-active' : ''}`}
              type="button"
              key={track.id}
              aria-current={isActive ? 'true' : undefined}
              onClick={() => onSelect(index)}
            >
              <span className="playlist-art">
                {track.artwork ? (
                  <img
                    src={track.artwork}
                    alt=""
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                  />
                ) : (
                  <span className="playlist-art-fallback"><Icon name="music" /></span>
                )}
                <span className="playlist-art-overlay">
                  <Icon name={isActive && isPlaying ? 'equalizer' : 'play'} />
                </span>
              </span>
              <span className="playlist-track-copy">
                <span className="playlist-track-title">{track.title}</span>
                <span className="playlist-track-artist">{track.artist}</span>
              </span>
              <span className="playlist-track-duration">{formatDuration(track.duration)}</span>
            </button>
          )
        })}
      </div>

      <div className="playlist-footer">
        <span><Icon name="music" /> Streamable tracks from Audius.</span>
        <span className="playlist-footer-mark"><Icon name="wave" /></span>
      </div>
    </aside>
  )
}

export default Playlist
