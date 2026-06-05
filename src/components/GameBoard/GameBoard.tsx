'use client';

import React from 'react';
import styles from './GameBoard.module.scss';
import { Board } from '@/types/board';
import { Piece } from '@/types/piece';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@/constants/settings';

interface GameBoardProps {
  board: Board;
  currentPiece: Piece | null;
}

export const GameBoard: React.FC<GameBoardProps> = ({ board, currentPiece }) => {
  const renderBoard = () => {
    const displayBoard = board.map(row =>
      row.map(cell => ({ ...cell }))
    );

    if (currentPiece) {
      for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
          if (currentPiece.shape[y][x] !== 0) {
            const boardX = currentPiece.x + x;
            const boardY = currentPiece.y + y;
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
              displayBoard[boardY][boardX] = {
                filled: true,
                color: '#a855f7',
                type: currentPiece.type,
              };
            }
          }
        }
      }
    }

    return displayBoard.map((row, y) => (
      <div key={y} className={styles.row}>
        {row.map((cell, x) => (
          <div
            key={x}
            className={`${styles.cell} ${cell.filled ? styles.filled : ''}`}
            style={{ backgroundColor: cell.filled ? cell.color : 'transparent' }}
          />
        ))}
      </div>
    ));
  };

  return <div className={styles.board}>{renderBoard()}</div>;
};