'use client';

import React from 'react';
import styles from './Modal.module.scss';

interface ModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, title, message, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.message}>{message}</p>
        <button onClick={onClose} className={styles.button}>
          НОВАЯ ИГРА
        </button>
      </div>
    </div>
  );
};