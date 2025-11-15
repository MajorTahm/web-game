import { makeAutoObservable } from 'mobx'

class GameStore {
  score: number = 0
  isPlaying: boolean = false

  constructor() {
    makeAutoObservable(this)
  }

  incrementScore(amount: number = 1): void {
    this.score += amount
  }

  resetScore(): void {
    this.score = 0
  }

  setPlaying(playing: boolean): void {
    this.isPlaying = playing
  }
}

let gameStoreInstance: GameStore | null = null

export const useGameStore = (): GameStore => {
  if (!gameStoreInstance) {
    gameStoreInstance = new GameStore()
  }
  return gameStoreInstance
}

