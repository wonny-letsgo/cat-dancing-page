import '../styles/controls.css'

const SPEED_OPTIONS = [
  { label: '느리게', value: 0.5 },
  { label: '보통', value: 1 },
  { label: '빠르게', value: 2 },
]

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className="controls">
      <button
        className={`play-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '정지' : '재생'}</span>
      </button>

      <div className="speed-controls" role="group" aria-label="속도 조절">
        <span className="speed-label">속도</span>
        <div className="speed-buttons">
          {SPEED_OPTIONS.map(option => (
            <button
              key={option.value}
              className={`speed-btn ${speed === option.value ? 'active' : ''}`}
              onClick={() => onSpeedChange(option.value)}
              aria-pressed={speed === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
