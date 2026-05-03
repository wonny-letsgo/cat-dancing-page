import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import { useAnimation } from './hooks/useAnimation'
import './App.css'

export default function App() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation()

  return (
    <main className="app">
      <h1 className="title">
        <span className="title-emoji">🐱</span>
        춤추는 고양이
        <span className="title-emoji">🎵</span>
      </h1>

      <div className="card">
        <DancingCat isPlaying={isPlaying} speed={speed} />
      </div>

      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        onToggle={toggle}
        onSpeedChange={changeSpeed}
      />

      <p className="subtitle">
        {isPlaying ? '🕺 신나게 춤추는 중이에요!' : '💤 쉬고 있어요... 재생을 눌러주세요!'}
      </p>
    </main>
  )
}
