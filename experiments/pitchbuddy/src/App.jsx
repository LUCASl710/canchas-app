import { useEffect, useRef, useState } from 'react'
import './styles.css'

const DURATIONS = { focus: 25 * 60, break: 5 * 60 }

function chime() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return

  const ctx = new AudioContextClass()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.frequency.value = 880
  gain.gain.setValueAtTime(0.12, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35)

  osc.start()
  osc.stop(ctx.currentTime + 0.35)
}

export default function App() {
  const [mode, setMode] = useState('focus')
  const [left, setLeft] = useState(DURATIONS.focus)
  const [running, setRunning] = useState(false)
  const [kick, setKick] = useState(false)
  const [pinned, setPinned] = useState(true)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!running) return undefined

    intervalRef.current = setInterval(() => {
      setLeft((seconds) => {
        if (seconds <= 1) {
          clearInterval(intervalRef.current)
          setRunning(false)
          setKick(true)
          chime()
          window.setTimeout(() => setKick(false), 900)
          return 0
        }
        return seconds - 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [running])

  const switchMode = (next) => {
    setMode(next)
    setLeft(DURATIONS[next])
    setRunning(false)
  }

  const reset = () => {
    setLeft(DURATIONS[mode])
    setRunning(false)
  }

  const togglePin = () => {
    const next = !pinned
    setPinned(next)
    window.api?.pin(next)
  }

  const minutes = String(Math.floor(left / 60)).padStart(2, '0')
  const seconds = String(left % 60).padStart(2, '0')

  return (
    <div className="widget">
      <header className="titlebar">
        <span className="grip">•••</span>
        <button
          type="button"
          className="icon close"
          title="Close"
          onClick={() => window.api?.close()}
        >
          ×
        </button>
      </header>

      <div className={`scene ${kick ? 'kicking' : ''}`}>
        <span className="keeper" role="img" aria-label="goalkeeper">🧤</span>
        <span className="ball" role="img" aria-label="ball">⚽</span>
        <span className="ground" />
      </div>

      <div className="timer" aria-live="polite">
        {minutes}:{seconds}
      </div>

      <div className="tabs">
        <button
          type="button"
          className={mode === 'focus' ? 'active' : ''}
          onClick={() => switchMode('focus')}
        >
          Focus 25
        </button>
        <button
          type="button"
          className={mode === 'break' ? 'active' : ''}
          onClick={() => switchMode('break')}
        >
          Break 5
        </button>
      </div>

      <div className="controls">
        <button type="button" onClick={() => setRunning((value) => !value)}>
          {running ? '❚❚' : '▶'}
        </button>
        <button type="button" onClick={reset} title="Reset">↺</button>
        <button
          type="button"
          className={pinned ? 'on' : ''}
          onClick={togglePin}
          title="Always on top"
        >
          📌
        </button>
      </div>

      <footer>PitchBuddy · v1.0</footer>
    </div>
  )
}
