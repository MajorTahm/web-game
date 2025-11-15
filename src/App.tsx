import { useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { PixiApp } from './game/PixiApp'
import { useGameStore } from './stores/GameStore'

const App = observer(() => {
  const canvasRef = useRef<HTMLDivElement>(null)
  const pixiAppRef = useRef<PixiApp | null>(null)
  const gameStore = useGameStore()

  useEffect(() => {
    if (canvasRef.current && !pixiAppRef.current) {
      pixiAppRef.current = new PixiApp({
        container: canvasRef.current,
        width: 800,
        height: 600,
      })
    }

    return () => {
      if (pixiAppRef.current) {
        pixiAppRef.current.destroy()
        pixiAppRef.current = null
      }
    }
  }, [])

  return (
    <div className="app">
      <div className="game-container">
        <div ref={canvasRef} className="canvas-wrapper" />
        <div className="ui-overlay">
          <h1>Web Game</h1>
          <p>Score: {gameStore.score}</p>
        </div>
      </div>
    </div>
  )
})

export default App

