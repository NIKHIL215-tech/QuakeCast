import React from 'react';
import { Activity, Globe, Map as MapIcon, RotateCcw } from 'lucide-react';

const Header = ({ viewMode, setViewMode, lastUpdated, onRefresh }) => {
  return (
    <header className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid var(--border-color)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          background: 'var(--accent-primary)',
          color: 'white',
          padding: '0.5rem',
          borderRadius: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Activity size={24} />
        </div>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1 }}>QuakeCast</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>REAL-TIME SEISMIC MONITOR</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div className="glass" style={{
          display: 'flex',
          padding: '0.25rem',
          borderRadius: '0.75rem',
          background: '#f1f5f9'
        }}>
          <button
            onClick={() => setViewMode('3d')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: viewMode === '3d' ? 'white' : 'transparent',
              boxShadow: viewMode === '3d' ? 'var(--shadow-sm)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem',
              transition: 'all 0.2s'
            }}
          >
            <Globe size={16} /> 3D Globe
          </button>
          <button
            onClick={() => setViewMode('2d')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: viewMode === '2d' ? 'white' : 'transparent',
              boxShadow: viewMode === '2d' ? 'var(--shadow-sm)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem',
              transition: 'all 0.2s'
            }}
          >
            <MapIcon size={16} /> 2D Map
          </button>
        </div>

        <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>LAST UPDATED</p>
            <p style={{ fontSize: '0.875rem', fontWeight: 700 }}>{lastUpdated || 'Loading...'}</p>
          </div>
          <button 
            onClick={onRefresh}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-color)',
              padding: '0.5rem',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <RotateCcw size={18} color="var(--text-secondary)" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
