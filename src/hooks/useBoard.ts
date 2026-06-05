import { useState, useCallback } from 'react';
import { Board } from '@/types/board';
import { Piece } from '@/types/piece';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@/constants/settings';

const createEmptyBoard = (): Board => {
  return Array(BOARD_HEIGHT)
    .fill(null)
    .map(() =>
      Array(BOARD_WIDTH)
        .fill(null)
        .map(() => ({ filled: false, color: '', type: '' }))
    );
};

export const useBoard = () => {
  const [board, setBoard] = useState<Board>(createEmptyBoard());

  const mergePieceToBoard = useCallback((piece: Piece, color: string): Board => {
    const newBoard = board.map(row => row.map(cell => ({ ...cell })));

    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x] !== 0) {
          const boardX = piece.x + x;
          const boardY = piece.y + y;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            newBoard[boardY][boardX] = {
              filled: true,
              color,
              type: piece.type,
            };
          }
        }
      }
    }
    setBoard(newBoard);
    return newBoard; 
  }, [board]);

  const clearLines = useCallback((currentBoard: Board): { linesCleared: number; newBoard: Board } => {
    let linesCleared = 0;

    const filteredBoard = currentBoard.filter(row => {
      const isFull = row.every(cell => cell.filled);
      if (isFull) linesCleared++;
      return !isFull;
    });

    if (linesCleared === 0) {
      return { linesCleared: 0, newBoard: currentBoard };
    }

    const emptyRows = Array(linesCleared)
      .fill(null)
      .map(() =>
        Array(BOARD_WIDTH)
          .fill(null)
          .map(() => ({ filled: false, color: '', type: '' }))
      );

    const newBoard = [...emptyRows, ...filteredBoard];
    setBoard(newBoard);

    return { linesCleared, newBoard };
  }, []);

  const resetBoard = useCallback(() => {
    setBoard(createEmptyBoard());
  }, []);

  return { board, mergePieceToBoard, clearLines, resetBoard };
};