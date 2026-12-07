import { useEffect, useRef, useState } from 'react'
import { getTrackStreamUrl, SEARCH_QUERY, searchAudiusTracks } from './api/audius.js'
import Icon from './components/Icon.jsx'
import TrackInfo from './components/TrackInfo.jsx'
import PlaybackControls from './components/PlaybackControls.jsx'
import ProgressBar from './components/ProgressBar.jsx'
import VolumeControl from './components/VolumeControl.jsx'
import Playlist from './components/Playlist.jsx'

function App() {
  const audioRef = useRef(null)
  const [tracks, setTracks] = useState([])
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [autoplay, setAutoplay] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [metadataLoaded, setMetadataLoaded] = useState(false)
  const [volume, setVolume] = useState(0.72)
  const [playbackError, setPlaybackError] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [requestVersion, setRequestVersion] = useState(0)
  const currentTrack = tracks[trackIndex] ?? null
  const playRequestRef = useRef(0)

  useEffect(() => {
    const controller = new AbortController()

    searchAudiusTracks({ signal: controller.signal })
      .then((results) => {
        setTracks(results)
        setTrackIndex(0)
        setCurrentTime(0)
        setDuration(results[0]?.duration || 0)
        setMetadataLoaded(false)
        setIsPlaying(false)
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setLoadError(error.message || 'Could not load Audius tracks.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [requestVersion])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    const requestId = ++playRequestRef.current
    if (!audio || !currentTrack) {
      audio?.pause()
      return
    }

    if (!isPlaying) {
      audio.pause()
      return
    }

    audio.play()
      .then(() => {
        if (requestId === playRequestRef.current) setPlaybackError('')
      })
      .catch(() => {
        if (requestId !== playRequestRef.current) return
        setIsPlaying(false)
        setPlaybackError('This track could not be played. Try another track or check your connection.')
      })

    return () => {
      playRequestRef.current += 1
    }
  }, [currentTrack, isPlaying])

  function selectTrack(index) {
    if (index < 0 || index >= tracks.length) return
    setTrackIndex(index)
    setCurrentTime(0)
    setDuration(tracks[index].duration || 0)
    setMetadataLoaded(false)
    setPlaybackError('')
    setIsPlaying(true)
  }

  function playNext() {
    if (tracks.length === 0) return
    selectTrack((trackIndex + 1) % tracks.length)
  }

  function playPrevious() {
    if (currentTime > 3 && audioRef.current) {
      audioRef.current.currentTime = 0
      setCurrentTime(0)
      return
    }

    if (tracks.length > 0) {
      selectTrack((trackIndex - 1 + tracks.length) % tracks.length)
    }
  }

  function togglePlayback() {
    if (!currentTrack) return
    setPlaybackError('')
    setIsPlaying((playing) => !playing)
  }

  function handleSeek(time) {
    if (!audioRef.current || !metadataLoaded) return
    audioRef.current.currentTime = time
    setCurrentTime(time)
  }

  function handleEnded() {
    if (autoplay) {
      playNext()
    } else {
      setIsPlaying(false)
    }
  }

  function retrySearch() {
    setLoading(true)
    setLoadError('')
    setTracks([])
    setTrackIndex(0)
    setCurrentTime(0)
    setDuration(0)
    setMetadataLoaded(false)
    setIsPlaying(false)
    setRequestVersion((version) => version + 1)
  }

  function updateDuration(audio, loaded = false) {
    setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    if (loaded) setMetadataLoaded(true)
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Sonora home">
          <span className="brand-mark"><Icon name="wave" /></span>
          <span>sonora<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-note">
          <span className="live-dot" aria-hidden="true" />
          Your little corner of sound
        </div>
        <button
          className={`autoplay-toggle ${autoplay ? 'is-on' : ''}`}
          type="button"
          role="switch"
          aria-checked={autoplay}
          onClick={() => setAutoplay((enabled) => !enabled)}
        >
          <span className="switch-track"><span className="switch-thumb" /></span>
          <span>Autoplay</span>
        </button>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">YOUR DAILY SOUNDTRACK</p>
          <h1>A little music, <span>a lot of feeling.</span></h1>
          <p className="intro-copy">Press play and let the day find its rhythm.</p>
        </div>
        <div className="listening-note"><Icon name="headphones" /> Made for the in-between moments</div>
      </section>

      <section className="player-layout" aria-label="Music player">
        <div className="now-playing-card">
          <div className="artwork-wrap">
            <div className="artwork-fallback"><Icon name="music" /></div>
            {currentTrack?.artwork && (
              <img
                className="album-artwork"
                src={currentTrack.artwork}
                alt={`${currentTrack.title} artwork`}
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
            )}
            {currentTrack && (
              <div className="artwork-caption">
                <span className="artwork-caption-label">NOW PLAYING</span>
                <span className="artwork-caption-icon"><Icon name="equalizer" /></span>
              </div>
            )}
          </div>

          <div className="track-and-controls">
            {currentTrack ? (
              <TrackInfo track={currentTrack} />
            ) : (
              <div className="empty-track-info">
                {loading ? 'Finding your next favorite…' : 'No track selected'}
              </div>
            )}
            {playbackError && <p className="playback-error" role="alert">{playbackError}</p>}
            <ProgressBar
              currentTime={currentTime}
              duration={duration}
              disabled={!metadataLoaded}
              onSeek={handleSeek}
            />
            <div className="control-row">
              <PlaybackControls
                isPlaying={isPlaying}
                disabled={!currentTrack}
                onPlayPause={togglePlayback}
                onNext={playNext}
                onPrevious={playPrevious}
              />
              <VolumeControl volume={volume} onChange={setVolume} />
            </div>
          </div>
        </div>

        <Playlist
          tracks={tracks}
          activeIndex={trackIndex}
          isPlaying={isPlaying}
          loading={loading}
          error={loadError}
          query={SEARCH_QUERY}
          onSelect={selectTrack}
          onRetry={retrySearch}
        />
      </section>

      <footer className="footer-note">
        <span>Explore standout tracks</span>
        <span>Designed by CJ for music lovers</span>
        <span className="footer-right"><span className="live-dot" aria-hidden="true" /> GOOD SOUND, GOOD MOOD</span>
      </footer>

      <audio
        ref={audioRef}
        src={currentTrack ? getTrackStreamUrl(currentTrack.id) : undefined}
        preload="metadata"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => updateDuration(event.currentTarget, true)}
        onDurationChange={(event) => updateDuration(event.currentTarget)}
        onEnded={handleEnded}
        onError={() => {
          if (!currentTrack) return
          setIsPlaying(false)
          setPlaybackError('Audius could not stream this track. Please choose another one.')
        }}
      />
    </main>
  )
}

export default App
