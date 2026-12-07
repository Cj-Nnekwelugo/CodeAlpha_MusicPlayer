import Icon from './Icon.jsx'

function VolumeControl({ volume, onChange }) {
  return (
    <div className="volume-control">
      <Icon name="volume" />
      <label className="sr-only" htmlFor="volume">Volume</label>
      <input
        id="volume"
        className="range-input volume-input"
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        style={{ '--range-progress': `${volume * 100}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  )
}

export default VolumeControl
