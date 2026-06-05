'use client';

import { GameBoard } from '@/components/GameBoard/GameBoard';
import { ScorePanel } from '@/components/ScorePanel/ScorePanel';
import { NextPiece } from '@/components/NextPiece/NextPiece';
import { Controls } from '@/components/Controls/Controls';
import { Modal } from '@/components/Modal/Modal';
import { useGame } from '@/hooks/useGame';
import { useKeyboard } from '@/hooks/useKeyboard';
import styles from './page.module.scss';

export default function Home() {
  const {
    board,
    currentPiece,
    nextPiece,
    gameState,
    movePiece,
    rotatePiece,
    hardDrop,
    startGame,
    pauseGame,
    resetGame,
  } = useGame();

  useKeyboard(
    {
      onLeft: () => { if (!gameState.paused) movePiece(-1, 0); },
      onRight: () => { if (!gameState.paused) movePiece(1, 0); },
      onDown: () => { if (!gameState.paused) movePiece(0, 1); },
      onUp: () => { if (!gameState.paused) rotatePiece(); },
      onSpace: () => { if (!gameState.paused) hardDrop(); },
      onPause: () => pauseGame(), // Кнопка P сработает и на паузе, чтобы снять её!
    },
    gameState.isPlaying && !gameState.gameOver
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>ТЕТРИС</h1>
      <div className={styles.gameWrapper}>
        
        {/* Игровая зона: стакан + встроенный оверлей паузы */}
        <div className={styles.gameArea}>
          <GameBoard board={board} currentPiece={currentPiece} />
          
          {/* СТИЛЬНЫЙ ОВЕРЛЕЙ ПАУЗЫ: отображается строго поверх стакана */}
          {gameState.paused && (
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              display: 'flex', flexDirection: 'column',
              justifyContent: 'center', alignItems: 'center',
              background: 'rgba(15, 23, 42, 0.85)', color: '#fff',
              zIndex: 10, borderRadius: '4px', textAlign: 'center',
              fontFamily: 'sans-serif'
            }}>
              <h2 style={{ color: '#eab308', margin: '0 0 10px 0' }}>ИГРА НА ПАУЗЕ</h2>
              <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>
                Нажмите <kbd style={{ background: '#334155', padding: '2px 6px', borderRadius: '4px' }}>P</kbd> для продолжения
              </p>
            </div>
          )}
        </div>

        <div className={styles.infoArea}>
          <ScorePanel
            score={gameState.score}
            level={gameState.level}
            lines={gameState.lines}
          />
          <NextPiece nextPiece={nextPiece} />
          <Controls
            onStart={startGame}
            onReset={resetGame}
            onPause={pauseGame}
            isPlaying={gameState.isPlaying}
            isPaused={gameState.paused}
            gameOver={gameState.gameOver}
          />
        </div>
      </div>
      <div className={styles.controlsHint}>
        <p>← → ↓ ↑ | Пробел - мгновенное падение | P - пауза</p>
      </div>
      <Modal
        isOpen={gameState.gameOver}
        title="ИГРА ОКОНЧЕНА"
        message={`Ваш счёт: ${gameState.score}\nУровень: ${gameState.level}`}
        onClose={resetGame}
      />
    </div>
  );
}