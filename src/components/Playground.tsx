'use client';

import React, { useState, useEffect } from 'react';
import { Play, Sparkles } from 'lucide-react';
import styles from './Playground.module.css';
import { motion, AnimatePresence } from 'framer-motion';
import { playSuccess } from '../utils/audio';

const defaultCode = `<!-- Write your HTML below! -->
<h1 style="color: blue; text-align: center;">
  Hello World! 👋
</h1>

<button onclick="alert('Yay! It works!')" style="font-size: 24px; padding: 12px 24px; border-radius: 12px; background: #ff6b6b; color: white; border: none; cursor: pointer;">
  Click Me!
</button>
`;

export default function Playground() {
  const [code, setCode] = useState(defaultCode);
  const [srcDoc, setSrcDoc] = useState('');
  const [showSparkles, setShowSparkles] = useState(false);

  // Run code on mount without animation
  useEffect(() => {
    setSrcDoc(code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRunCode = () => {
    playSuccess();
    setSrcDoc(code);
    setShowSparkles(true);
    setTimeout(() => setShowSparkles(false), 1500);
  };

  return (
    <div className={`glass ${styles.container}`}>
      <div className={styles.header}>
        <h2>✨ Code Magic Studio ✨</h2>
        <div style={{ position: 'relative' }}>
          <button className="btn btn-accent" onClick={handleRunCode}>
            <Play size={32} /> 
            Run My Code!
          </button>
          
          <AnimatePresence>
            {showSparkles && (
              <motion.div
                key="sparkle-1"
                initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                animate={{ opacity: 1, scale: 1.5, rotate: 20 }}
                exit={{ opacity: 0, scale: 2 }}
                transition={{ duration: 0.6 }}
                style={{ position: 'absolute', top: -20, right: -20, pointerEvents: 'none' }}
              >
                <Sparkles size={48} color="#ff6b6b" fill="#ffe66d" />
              </motion.div>
            )}
            {showSparkles && (
              <motion.div
                key="sparkle-2"
                initial={{ opacity: 0, scale: 0.5, rotate: 20 }}
                animate={{ opacity: 1, scale: 1.2, rotate: -30 }}
                exit={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ position: 'absolute', bottom: -10, left: -20, pointerEvents: 'none' }}
              >
                <Sparkles size={32} color="#4ecdc4" fill="#4ecdc4" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className={styles.workspace}>
        <div className={styles.editorArea}>
          <div className={styles.label}>Type Code Here ⌨️</div>
          <textarea
            className={styles.textarea}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck="false"
          />
        </div>

        <div className={styles.previewArea}>
          <div className={styles.label}>See Magic Here 🎇</div>
          <div className={styles.iframeWrapper}>
            <iframe
              srcDoc={srcDoc}
              title="output"
              sandbox="allow-scripts"
              className={styles.iframe}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
