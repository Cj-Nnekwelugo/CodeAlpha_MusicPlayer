import Icon from './Icon.jsx'

function PlaybackControls({ isPlaying, disabled = false, onPlayPause, onNext, onPrevious }) {
  return (
    <div className="playback-controls" aria-label="Playback controls">
      <button className="transport-button" type="button" onClick={onPrevious} aria-label="Previous track" disabled={disabled}>
        <Icon name="previous" />
      </button>
      <button
        className="play-button"
        type="button"
        onClick={onPlayPause}
        aria-label={isPlaying ? 'Pause' : 'Play'}
        disabled={disabled}
      >
        <Icon name={isPlaying ? 'pause' : 'play'} />
      </button>
      <button className="transport-button" type="button" onClick={onNext} aria-label="Next track" disabled={disabled}>
        <Icon name="next" />
      </button>
    </div>
  )
}

export default PlaybackControls
