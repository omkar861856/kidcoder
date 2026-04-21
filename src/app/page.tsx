'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import CodingBuddy from '@/components/CodingBuddy';
import Playground from '@/components/Playground';
import ParentGate from '@/components/ParentGate';

export default function Home() {
  const [isParentGateOpen, setIsParentGateOpen] = useState(false);
  const [isParentZoneUnlocked, setIsParentZoneUnlocked] = useState(false);

  const handleParentSuccess = () => {
    setIsParentGateOpen(false);
    setIsParentZoneUnlocked(true);
    // In a real app, you would route to a /parents dashboard or show settings
    alert("Welcome to the Parent Zone! In the future, settings like strict-mode will appear here.");
  };

  return (
    <>
      <Navbar onOpenParents={() => setIsParentGateOpen(true)} />
      
      <div className="app-container">
        <header style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h1 style={{ fontSize: '3.5rem', color: 'var(--primary)' }}>🚀 Code Explorers 🚀</h1>
          <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-color)' }}>
            Write real code and ask Robo-Buddy for help!
          </p>
        </header>

        <main className="main-layout">
          <CodingBuddy />
          <Playground />
        </main>
      </div>

      <ParentGate 
        isOpen={isParentGateOpen} 
        onClose={() => setIsParentGateOpen(false)} 
        onSuccess={handleParentSuccess} 
      />
    </>
  );
}
