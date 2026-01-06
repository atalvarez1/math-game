import React, { useState, useEffect } from 'react';

/**
 * Settings - Parent control panel
 */
const Settings = ({ onClose, onResetProgress }) => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [maxBowls, setMaxBowls] = useState(4);
  const [maxItemsPerBowl, setMaxItemsPerBowl] = useState(2);

  // Load settings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('equalGroupsSettings');
    if (saved) {
      const settings = JSON.parse(saved);
      setSoundEnabled(settings.soundEnabled ?? true);
      setMaxBowls(settings.maxBowls ?? 4);
      setMaxItemsPerBowl(settings.maxItemsPerBowl ?? 2);
    }
  }, []);

  // Save settings to localStorage
  const saveSettings = () => {
    const settings = {
      soundEnabled,
      maxBowls,
      maxItemsPerBowl,
    };
    localStorage.setItem('equalGroupsSettings', JSON.stringify(settings));
    onClose();
  };

  const handleReset = () => {
    if (confirm('Reset all progress? This cannot be undone.')) {
      onResetProgress();
      onClose();
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 3000,
        padding: '1rem',
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'white',
          borderRadius: '20px',
          padding: '2rem',
          maxWidth: '500px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        <h2 style={{ marginBottom: '1.5rem', color: '#424242' }}>⚙️ Settings</h2>

        {/* Sound toggle */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem',
            backgroundColor: '#f5f5f5',
            borderRadius: '10px',
            cursor: 'pointer',
          }}>
            <span style={{ fontSize: '1.2rem', color: '#424242' }}>🔊 Sound</span>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              style={{
                width: '50px',
                height: '30px',
                cursor: 'pointer',
              }}
            />
          </label>
        </div>

        {/* Difficulty settings */}
        <div style={{
          marginBottom: '1.5rem',
          padding: '1rem',
          backgroundColor: '#f5f5f5',
          borderRadius: '10px',
        }}>
          <h3 style={{ marginBottom: '1rem', color: '#424242' }}>Difficulty Range</h3>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#666' }}>
              Maximum Bowls: {maxBowls}
            </label>
            <input
              type="range"
              min="2"
              max="5"
              value={maxBowls}
              onChange={(e) => setMaxBowls(parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.9rem',
              color: '#999',
            }}>
              <span>2 (Easier)</span>
              <span>5 (Harder)</span>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#666' }}>
              Maximum Items per Bowl: {maxItemsPerBowl}
            </label>
            <input
              type="range"
              min="1"
              max="4"
              value={maxItemsPerBowl}
              onChange={(e) => setMaxItemsPerBowl(parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.9rem',
              color: '#999',
            }}>
              <span>1 (Easier)</span>
              <span>4 (Harder)</span>
            </div>
          </div>

          <p style={{
            marginTop: '1rem',
            fontSize: '0.9rem',
            color: '#666',
            fontStyle: 'italic',
          }}>
            Game will only use levels within these ranges.
          </p>
        </div>

        {/* Reset progress */}
        <button
          onClick={handleReset}
          style={{
            width: '100%',
            padding: '1rem',
            backgroundColor: '#FF5252',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '1.1rem',
            marginBottom: '1rem',
          }}
        >
          🔄 Reset Progress
        </button>

        {/* Save and close */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={saveSettings}
            style={{
              flex: 1,
              padding: '1rem',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: 'bold',
            }}
          >
            ✓ Save & Close
          </button>

          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: '1rem',
              backgroundColor: '#9E9E9E',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1.1rem',
            }}
          >
            Cancel
          </button>
        </div>

        {/* Info */}
        <p style={{
          marginTop: '1.5rem',
          fontSize: '0.85rem',
          color: '#999',
          textAlign: 'center',
        }}>
          All data stored locally on this device. No internet required.
        </p>
      </div>
    </div>
  );
};

export default Settings;
