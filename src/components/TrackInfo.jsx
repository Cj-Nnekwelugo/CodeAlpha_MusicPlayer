function TrackInfo({ track }) {
  return (
    <div className="track-info">
      <div>
        <p className="track-album">{track.genre}</p>
        <h2 className="track-title">{track.title}</h2>
        <p className="track-artist">{track.artist}</p>
      </div>
      <span className="track-tag">IN THE MIX</span>
    </div>
  )
}

export default TrackInfo
