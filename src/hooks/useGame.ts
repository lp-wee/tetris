import { useState, useCallback, useRef, useEffect } from 'react';
import { GameState } from '@/types/game';
import { Piece, PieceDefinition } from '@/types/piece';
import { Board } from '@/types/board';
import { useBoard } from './useBoard';
import { checkCollision } from '@/utils/collision';
import { rotateShape } from '@/utils/rotation';
import { calculateScore } from '@/utils/scoring';
import { getRandomPieceDef, createPieceFromDef } from '@/utils/randomPiece';
import {
  BASE_SPEED,
  SPEED_DECREMENT,
  MIN_SPEED,
  LINES_PER_LEVEL,
} from '@/constants/settings';

const getSpeed = (level: number): number => {
  const speed = BASE_SPEED - (level - 1) * SPEED_DECREMENT;
  return Math.max(MIN_SPEED, speed);
};

export const useGame = () => {
  const { board, mergePieceToBoard, clearLines, resetBoard } = useBoard();
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    level: 1,
    lines: 0,
    gameOver: false,
    paused: false,
    isPlaying: false,
  });
  const [currentPiece, setCurrentPiece] = useState<Piece | null>(null);
  const [nextPiece, setNextPiece] = useState<PieceDefinition | null>(null);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const isDroppingRef = useRef<boolean>(false);

  const boardRef = useRef<Board>(board);
  const currentPieceRef = useRef<Piece | null>(currentPiece);
  const gameStateRef = useRef<GameState>(gameState);

  useEffect(() => { boardRef.current = board; }, [board]);
  useEffect(() => { currentPieceRef.current = currentPiece; }, [currentPiece]);
  useEffect(() => { gameStateRef.current = gameState; }, [gameState]);

  const spawnNewPiece = useCallback((currentBoard: Board): boolean => {
    if (!nextPiece) return false;

    const newPiece = createPieceFromDef(nextPiece);
    const newNextPiece = getRandomPieceDef();

    setCurrentPiece(newPiece);
    setNextPiece(newNextPiece);

    if (checkCollision(newPiece, currentBoard)) {
      setGameState(prev => ({ ...prev, gameOver: true, isPlaying: false }));
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return false;
    }
    return true;
  }, [nextPiece]);

  const lockPiece = useCallback((activePiece: Piece) => {
    if (isDroppingRef.current) return;
    
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = null;
    }

    const boardAfterMerge = mergePieceToBoard(activePiece, activePiece.color);
    
    const { linesCleared, newBoard } = clearLines(boardAfterMerge);

    if (linesCleared > 0) {
      setGameState(prev => {
        const newLines = prev.lines + linesCleared;
        const newLevel = Math.floor(newLines / LINES_PER_LEVEL) + 1;
        const newScore = prev.score + calculateScore(linesCleared) * prev.level;

        return {
          ...prev,
          score: newScore,
          lines: newLines,
          level: newLevel,
        };
      });
    }

    const success = spawnNewPiece(newBoard);
    if (!success) {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
    }
  }, [mergePieceToBoard, clearLines, spawnNewPiece]);

  const movePiece = useCallback(
    (dx: number, dy: number): boolean => {
      const activePiece = currentPieceRef.current;
      const activeBoard = boardRef.current;
      const activeState = gameStateRef.current;

      if (!activePiece || !activeState.isPlaying || activeState.paused || activeState.gameOver || isDroppingRef.current)
        return false;

      const newPiece = {
        ...activePiece,
        x: activePiece.x + dx,
        y: activePiece.y + dy,
      };

      if (!checkCollision(newPiece, activeBoard)) {
        setCurrentPiece(newPiece);
        return true;
      }

      if (dy === 1) {
        lockPiece(activePiece);
      }
      return false;
    },
    [lockPiece]
  );

  const rotatePiece = useCallback(() => {
    const activePiece = currentPieceRef.current;
    const activeBoard = boardRef.current;
    const activeState = gameStateRef.current;

    if (!activePiece || !activeState.isPlaying || activeState.paused || activeState.gameOver)
      return;

    const rotatedShape = rotateShape(activePiece.shape);
    const newPiece = {
      ...activePiece,
      shape: rotatedShape,
    };

    if (!checkCollision(newPiece, activeBoard)) {
      setCurrentPiece(newPiece);
    } else {
      const kickX = [-1, 1, -2, 2];
      for (const kick of kickX) {
        const kickedPiece = { ...newPiece, x: activePiece.x + kick };
        if (!checkCollision(kickedPiece, activeBoard)) {
          setCurrentPiece(kickedPiece);
          break;
        }
      }
    }
  }, []);

  const hardDrop = useCallback(() => {
    const activePiece = currentPieceRef.current;
    const activeBoard = boardRef.current;
    const activeState = gameStateRef.current;

    if (!activePiece || !activeState.isPlaying || activeState.paused || activeState.gameOver)
      return;

    if (isDroppingRef.current) return;
    isDroppingRef.current = true;

    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = null;
    }

    let newY = activePiece.y;
    while (!checkCollision({ ...activePiece, y: newY + 1 }, activeBoard)) {
      newY++;
    }

    const droppedPiece = { ...activePiece, y: newY };
    setCurrentPiece(droppedPiece);
    
    // Исправлено под деструктуризацию объекта и новые типы
    const boardAfterMerge = mergePieceToBoard(droppedPiece, droppedPiece.color);
    const { linesCleared, newBoard } = clearLines(boardAfterMerge);
    
    if (linesCleared > 0) {
      setGameState(prev => {
        const newLines = prev.lines + linesCleared;
        const newLevel = Math.floor(newLines / LINES_PER_LEVEL) + 1;
        const newScore = prev.score + calculateScore(linesCleared) * prev.level;
        return {
          ...prev,
          score: newScore,
          lines: newLines,
          level: newLevel,
        };
      });
    }

    const success = spawnNewPiece(newBoard);
    if (!success) {
      setGameState(prev => ({ ...prev, gameOver: true, isPlaying: false }));
    }

    isDroppingRef.current = false;
  }, [mergePieceToBoard, clearLines, spawnNewPiece]);

  const startGame = useCallback(() => {
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = null;
    }
    
    resetBoard();
    setGameState({
      score: 0,
      level: 1,
      lines: 0,
      gameOver: false,
      paused: false,
      isPlaying: true,
    });

    const firstNext = getRandomPieceDef();
    const firstPiece = createPieceFromDef(firstNext);
    
    currentPieceRef.current = firstPiece; // Мгновенно обновляем реф для старта
    setCurrentPiece(firstPiece);
    setNextPiece(getRandomPieceDef());
  }, [resetBoard]);

  const pauseGame = useCallback(() => {
    if (!gameState.isPlaying || gameState.gameOver) return;
    setGameState(prev => ({ ...prev, paused: !prev.paused }));
  }, [gameState.isPlaying, gameState.gameOver]);

  const resetGame = useCallback(() => {
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = null;
    }
    startGame();
  }, [startGame]);

  // Игровой цикл
  useEffect(() => {
    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = null;
    }

    if (gameState.isPlaying && !gameState.paused && !gameState.gameOver) {
      const speed = getSpeed(gameState.level);
      gameLoopRef.current = setInterval(() => {
        movePiece(0, 1);
      }, speed);
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
    };
  }, [gameState.isPlaying, gameState.paused, gameState.gameOver, gameState.level, movePiece]);

  return {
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
  };
};