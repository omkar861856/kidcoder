'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles, Code, Layout, AlertCircle } from 'lucide-react';
import styles from './CodingBuddy.module.css';
import { playClick, playError, playSuccess } from '../utils/audio';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function CodingBuddy() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm Robo-Buddy! 🤖 What do you want to learn today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;
    
    playClick();
    setHasError(false);
    
    const newMessages = [...messages, { role: 'user' as const, content: text }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });

      if (!res.ok) throw new Error('Buddy is sleeping!');
      if (!res.body) throw new Error('No stream found!');

      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);
      
      playSuccess();

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');
          for (const line of lines) {
            if (line.trim() !== '') {
              try {
                const parsed = JSON.parse(line);
                if (parsed.message?.content) {
                  setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1].content += parsed.message.content;
                    return updated;
                  });
                }
              } catch (e) {
                // Ignore parse errors on split chunks for simplicity
              }
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
      playError();
      setHasError(true);
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Oops! Something went wrong getting my thoughts together! 🛠️' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestion = (text: string) => {
    sendMessage(text);
  };

  return (
    <div className={`glass ${styles.chatContainer}`}>
      <div className={styles.header}>
        <motion.div 
          animate={isLoading ? { y: [-10, 10, -10], scale: [1, 1.1, 1] } : {}} 
          transition={{ repeat: Infinity, duration: 1.5 }}
          className={styles.avatar}
        >
          🤖
        </motion.div>
        <h2>Robo-Buddy</h2>
      </div>

      <div className={styles.messagesArea}>
        {messages.map((msg, idx) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            key={idx} 
            className={`${styles.messageBubble} ${msg.role === 'user' ? styles.userBubble : styles.botBubble}`}
          >
            {msg.content}
          </motion.div>
        ))}
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`${styles.messageBubble} ${styles.botBubble}`}
          >
            Thinking... <Sparkles className={styles.spin} size={24} />
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.suggestions}>
        <button className="btn btn-secondary btn-sm" onClick={() => handleSuggestion("What is HTML?")}>
          <Layout size={32} /> What is HTML?
        </button>
        <button className="btn btn-accent btn-sm" onClick={() => handleSuggestion("What is a Loop?")}>
          <Code size={32} /> What is a Loop?
        </button>
      </div>

      <div className={`${styles.inputArea} ${hasError ? 'pulse-hint' : ''}`}>
        {hasError && <AlertCircle size={32} color="var(--primary)" />}
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
          placeholder="Ask Robo-Buddy..."
          className={styles.input}
        />
        <button className="btn" aria-label="Send Message" onClick={() => sendMessage(input)} disabled={isLoading}>
          <Send size={32} />
        </button>
      </div>
    </div>
  );
}
