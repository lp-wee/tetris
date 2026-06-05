import { useEffect, useCallback } from 'react';

type KeyboardActions = {
  onLeft?: () => void;
  onRight?: () => void;
  onDown?: () => void;
  onUp?: () => void;
  onSpace?: () => void;
  onPause?: () => void;
};

export const useKeyboard = (actions: KeyboardActions, enabled: boolean = true) => {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          actions.onLeft?.();
          break;
        case 'ArrowRight':
          event.preventDefault();
          actions.onRight?.();
          break;
        case 'ArrowDown':
          event.preventDefault();
          actions.onDown?.();
          break;
        case 'ArrowUp':
          event.preventDefault();
          actions.onUp?.();
          break;
        case ' ':
        case 'Space':
          event.preventDefault();
          actions.onSpace?.();
          break;
        case 'p':
        case 'P':
          event.preventDefault();
          actions.onPause?.();
          break;
        default:
          break;
      }
    },
    [actions, enabled]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};