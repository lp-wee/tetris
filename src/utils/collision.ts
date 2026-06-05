import { Board } from '@/types/board';
import { Piece } from '@/types/piece';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@/constants/settings';

export const checkCollision = (
  piece: Piece,
  board: Board
): boolean => {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x] !== 0) {
        const boardX = piece.x + x;
        const boardY = piece.y + y;

        if (
          boardX < 0 ||
          boardX >= BOARD_WIDTH ||
          boardY >= BOARD_HEIGHT ||
          boardY < 0 ||
          (boardY >= 0 && board[boardY][boardX].filled)
        ) {
          return true;
        }
      }
    }
  }
  return false;
};

export const isWithinBounds = (
  piece: Piece,
  board: Board
): boolean => {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x] !== 0) {
        const boardX = piece.x + x;
        const boardY = piece.y + y;

        if (
          boardX < 0 ||
          boardX >= BOARD_WIDTH ||
          boardY >= BOARD_HEIGHT
        ) {
          return false;
        }
      }
    }
  }
  return true;
};