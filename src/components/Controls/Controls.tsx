'use client';

import React from 'react';
import styles from './Controls.module.scss';

interface ControlsProps {
  onReset: () => void;
  onPause: () => void;
  isPlaying: boolean;
  isPaused: boolean;
  gameOver: boolean;
}

export const Controls: React.FC<ControlsProps> = ({
  onReset,
  onPause,
  isPlaying,
  isPaused,
  gameOver,
}) => {
  return (
    <div className={styles.controls}>
      {isPlaying && !gameOver && (
        <button onClick={onPause} className={`${styles.button} ${styles.warning}`}>
          {isPaused ? 'ПРОДОЛЖИТЬ' : 'ПАУЗА'}
        </button>
      )}
      <button onClick={onReset} className={`${styles.button} ${styles.secondary}`}>
        НОВАЯ ИГРА
      </button>
    </div>
  );
};