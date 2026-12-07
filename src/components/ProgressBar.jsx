function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainder}`
}

function ProgressBar({ currentTime, duration, disabled = false, onSeek }) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="progress-section">
      <label className="sr-only" htmlFor="track-progress">Track progress</label>
      <input
        id="track-progress"
        className="range-input progress-input"
        type="range"
        min="0"
        max={duration || 0}
        step="0.1"
        value={Math.min(currentTime, duration || 0)}
        style={{ '--range-progress': `${progress}%` }}
        onChange={(event) => onSeek(Number(event.target.value))}
        disabled={disabled || !duration}
      />
      <div className="time-labels" aria-live="off">
        <span>{formatTime(currentTime)}</span>
        <span>{duration ? formatTime(duration) : '—:——'}</span>
      </div>
    </div>
  )
}

export default ProgressBar
