'use client';

import React from 'react';
import Link from 'next/link';
import { Home, Settings, Navigation, BookOpen } from 'lucide-react';
import styles from './Navbar.module.css';

interface NavbarProps {
  onOpenParents?: () => void;
}

export default function Navbar({ onOpenParents }: NavbarProps) {
  return (
    <nav className={styles.nav}>
      <Link href="/" style={{ textDecoration: 'none' }}>
        <div className={styles.logo}>
          <Navigation size={48} className={styles.logoIcon} />
          <h1>App for Kids</h1>
        </div>
      </Link>
      <div className={styles.actions}>
        <Link href="/">
          <button className="btn" aria-label="Home" title="Home" style={{ padding: '16px' }}>
            <Home size={32} />
          </button>
        </Link>
        <Link href="/guide">
          <button className="btn btn-accent" aria-label="Guide" title="Read Guide" style={{ padding: '16px' }}>
            <BookOpen size={32} /> Guide
          </button>
        </Link>
        {onOpenParents && (
          <button 
            className="btn btn-secondary" 
            aria-label="Parents Zone" 
            title="Parents Zone"
            onClick={onOpenParents}
            style={{ padding: '16px' }}
          >
            <Settings size={32} /> Parent
          </button>
        )}
      </div>
    </nav>
  );
}
