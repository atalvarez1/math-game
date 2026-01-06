import React from 'react';

/**
 * StartScreen - Welcome screen with play button
 */
const StartScreen = ({ onStart, onOpenSettings }) => {
  return (
    <div className="start-screen" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#E3F2FD',
      padding: '2rem',
    }}>
      <h1 style={{
        fontSize: '3rem',
        color: '#1976D2',
        marginBottom: '2rem',
        textAlign: 'center',
      }}>
        Equal Groups Game
      </h1>

      <p style={{
        fontSize: '1.5rem',
        color: '#424242',
        marginBottom: '3rem',
        textAlign: 'center',
      }}>
        Make the same amount in each bowl!
      </p>

      <button
        onClick={onStart}
        style={{
          fontSize: '2.5rem',
          padding: '1.5rem 3rem',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(76, 175, 80, 0.4)',
          transition: 'transform 0.2s',
          fontWeight: 'bold',
        }}
        onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
        onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        onTouchStart={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
        onTouchEnd={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        ▶️ Play!
      </button>

      {/* Grown-ups button in corner */}
      <button
        onClick={onOpenSettings}
        style={{
          position: 'absolute',
          bottom: '1rem',
          right: '1rem',
          fontSize: '1rem',
          padding: '0.5rem 1rem',
          backgroundColor: '#9E9E9E',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          opacity: 0.6,
        }}
      >
        ⚙️ Grown-ups
      </button>
    </div>
  );
};

export default StartScreen;
