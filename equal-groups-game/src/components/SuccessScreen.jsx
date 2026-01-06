import React, { useEffect } from 'react';

/**
 * SuccessScreen - Celebration screen shown when level is completed
 */
const SuccessScreen = ({ onContinue, isLastLevel = false }) => {
  // Auto-continue after 2 seconds
  useEffect(() => {
    if (!isLastLevel) {
      const timer = setTimeout(onContinue, 2000);
      return () => clearTimeout(timer);
    }
  }, [onContinue, isLastLevel]);

  return (
    <div className="success-screen" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(76, 175, 80, 0.95)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      animation: 'fadeIn 0.3s ease',
    }}>
      {/* Confetti effect */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '-10px',
              left: `${Math.random() * 100}%`,
              width: '10px',
              height: '10px',
              backgroundColor: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3'][i % 4],
              animation: `fall ${2 + Math.random() * 2}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Success message */}
      <div style={{
        fontSize: '4rem',
        marginBottom: '1rem',
        animation: 'bounce 0.5s ease',
      }}>
        🎉
      </div>

      <h2 style={{
        fontSize: '2.5rem',
        color: 'white',
        marginBottom: '1rem',
        textAlign: 'center',
        animation: 'bounce 0.5s ease 0.2s both',
      }}>
        {isLastLevel ? 'All Done!' : 'Great Job!'}
      </h2>

      <p style={{
        fontSize: '1.5rem',
        color: 'white',
        textAlign: 'center',
        animation: 'fadeIn 0.5s ease 0.4s both',
      }}>
        {isLastLevel ? 'You completed all levels!' : 'Same in each bowl!'}
      </p>

      {isLastLevel && (
        <button
          onClick={onContinue}
          style={{
            marginTop: '2rem',
            fontSize: '1.5rem',
            padding: '1rem 2rem',
            backgroundColor: 'white',
            color: '#4CAF50',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        >
          Play Again
        </button>
      )}
    </div>
  );
};

export default SuccessScreen;
