export interface GameState {
  score: number;
  level: number;
  lines: number;
  gameOver: boolean;
  paused: boolean;
  isPlaying: boolean;
}