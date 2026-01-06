import React, { useState, useRef, useEffect } from 'react';

/**
 * GrownupsGate - Requires holding button for 3 seconds to prevent accidental child access
 */
const GrownupsGate = ({ onUnlock, onClose }) => {
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const holdTimerRef = useRef(null);
  const progressIntervalRef = useRef(null);

  const startHolding = () => {
    setIsHolding(true);
    const startTime = Date.now();

    progressIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / 3000) * 100, 100);
      setHoldProgress(progress);
    }, 50);

    holdTimerRef.current = setTimeout(() => {
      onUnlock();
      cleanup();
    }, 3000);
  };

  const stopHolding = () => {
    cleanup();
  };

  const cleanup = () => {
    setIsHolding(false);
    setHoldProgress(0);
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return cleanup;
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          padding: '2rem',
          maxWidth: '400px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ marginBottom: '1rem', color: '#424242' }}>Grown-ups Only</h2>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Hold the button for 3 seconds to access settings
        </p>

        <div
          style={{
            position: 'relative',
            display: 'inline-block',
          }}
        >
          <button
            onMouseDown={startHolding}
            onMouseUp={stopHolding}
            onMouseLeave={stopHolding}
            onTouchStart={startHolding}
            onTouchEnd={stopHolding}
            style={{
              fontSize: '1.5rem',
              padding: '1.5rem 3rem',
              backgroundColor: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              fontWeight: 'bold',
            }}
          >
            <span style={{ position: 'relative', zIndex: 1 }}>
              {isHolding ? 'Keep Holding...' : 'Hold Here'}
            </span>

            {/* Progress bar */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                width: `${holdProgress}%`,
                transition: 'width 0.05s linear',
              }}
            />
          </button>
        </div>

        <button
          onClick={onClose}
          style={{
            marginTop: '1.5rem',
            padding: '0.5rem 1.5rem',
            backgroundColor: 'transparent',
            color: '#666',
            border: '1px solid #ddd',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'block',
            width: '100%',
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default GrownupsGate;
