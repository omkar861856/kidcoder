'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, X } from 'lucide-react';
import styles from './ParentGate.module.css';
import { playError, playSuccess } from '../utils/audio';

interface ParentGateProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ParentGate({ isOpen, onClose, onSuccess }: ParentGateProps) {
  const [answer, setAnswer] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  
  // Hardcoded challenge for simplicity (in a real app, you might randomize it)
  const challenge = "12 × 8";
  const expectedAnswer = "96";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() === expectedAnswer) {
      playSuccess();
      onSuccess();
      setAnswer('');
    } else {
      playError();
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 400); // match shake duration
      setAnswer('');
    }
  };

  useEffect(() => {
    if (isOpen) setAnswer('');
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.overlay}>
          <motion.div 
            className={`${styles.modal} ${errorShake ? 'shake' : ''}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
              <X size={32} />
            </button>
            <div className={styles.iconWrapper}>
              <Lock size={48} color="white" />
            </div>
            <h2>Parents Only!</h2>
            <p className={styles.instruction}>Ask an adult to solve this to continue:</p>
            
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.challengeBox}>
                What is {challenge}?
              </div>
              <input 
                type="number"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className={styles.input}
                placeholder="Enter answer"
                autoFocus
              />
              <button type="submit" className="btn btn-accent">Submit</button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
