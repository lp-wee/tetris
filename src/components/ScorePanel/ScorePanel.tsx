'use client';

import React from 'react';
import styles from './ScorePanel.module.scss';

interface ScorePanelProps {
  score: number;
  level: number;
  lines: number;
}

export const ScorePanel: React.FC<ScorePanelProps> = ({ score, level, lines }) => {
  return (
    <div className={styles.panel}>
      <div className={styles.item}>
        <span className={styles.label}>СЧЁТ</span>
        <span className={styles.value}>{score}</span>
      </div>
      <div className={styles.item}>
        <span className={styles.label}>УРОВЕНЬ</span>
        <span className={styles.value}>{level}</span>
      </div>
      <div className={styles.item}>
        <span className={styles.label}>ЛИНИИ</span>
        <span className={styles.value}>{lines}</span>
      </div>
    </div>
  );
};