import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

const ps = (isPlaying) => ({ animationPlayState: isPlaying ? 'running' : 'paused' })

export default function DancingCat({ isPlaying, speed }) {
  const danceDuration = `${2 / speed}s`

  return (
    <div className="dancing-cat-wrapper">
      <div className="stage-lights">
        <div className="light light-left"   style={ps(isPlaying)} />
        <div className="light light-right"  style={ps(isPlaying)} />
        <div className="light light-center" style={ps(isPlaying)} />
      </div>

      <div className="cat-scene">
        <div className="particles">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="particle" style={ps(isPlaying)} />
          ))}
        </div>

        <div className="disco-ball" style={ps(isPlaying)} />

        <div className="disco-rays">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="ray" style={ps(isPlaying)} />
          ))}
        </div>

        <div className="music-notes">
          {['♪','♫','♩','♬'].map((n, i) => (
            <span key={i} className={`note note-${i+1}`} style={ps(isPlaying)}>{n}</span>
          ))}
        </div>

        <div
          className="cat-container"
          style={{ '--dance-duration': danceDuration }}
        >
          <div className="cat-glow-ring" style={ps(isPlaying)} />
          <div className="cat-body-wrapper" style={{ ...ps(isPlaying), animationDuration: danceDuration }}>
            <img
              src={catSvg}
              alt="Dancing cat"
              className="cat-image"
              style={{
                ...ps(isPlaying),
                animationDuration: danceDuration,
              }}
            />
          </div>
        </div>

        <div className="stage-floor" style={ps(isPlaying)} />
      </div>

      {!isPlaying && (
        <div className="paused-overlay">
          <span>일시정지</span>
        </div>
      )}
    </div>
  )
}
