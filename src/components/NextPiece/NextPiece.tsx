'use client';

import React from 'react';
import styles from './NextPiece.module.scss';
import { PieceDefinition } from '@/types/piece';

interface NextPieceProps {
  nextPiece: PieceDefinition | null;
}

export const NextPiece: React.FC<NextPieceProps> = ({ nextPiece }) => {
  const renderShape = () => {
    if (!nextPiece) return null;

    const shape = nextPiece.shape;
    const filteredShape = shape.filter(row => row.some(cell => cell !== 0));

    return filteredShape.map((row, y) => (
      <div key={y} className={styles.row}>
        {row.map((cell, x) => (
          <div
            key={x}
            className={`${styles.cell} ${cell !== 0 ? styles.filled : ''}`}
            style={{ backgroundColor: cell !== 0 ? nextPiece.color : 'transparent' }}
          />
        ))}
      </div>
    ));
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>СЛЕДУЮЩАЯ</h3>
      <div className={styles.piecePreview}>{renderShape()}</div>
    </div>
  );
};