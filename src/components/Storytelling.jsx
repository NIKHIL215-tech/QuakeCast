import React from 'react';
import { Info, BarChart3, PieChart, Activity } from 'lucide-react';

const Storytelling = ({ data, onToggleRiskMap, showRiskMap, onOpenHistorical, showMajorPlatesOnly, onToggleMajorPlates }) => {
  if (!data || data.length === 0) return null;

  // Magnitude categories
  const categories = {
    micro: data.filter(d => d.properties.mag < 3).length,
    minor: data.filter(d => d.properties.mag >= 3 && d.properties.mag < 5).length,
    moderate: data.filter(d => d.properties.mag >= 5 && d.properties.mag < 7).length,
    major: data.filter(d => d.properties.mag >= 7).length
  };

  const total = data.length;

  return (
    <div style={{ padding: '2rem', background: '#f8fafc', borderTop: '1px solid var(--border-color)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <BarChart3 color="var(--accent-primary)" size={24} />
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Seismic Data Insights</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
        {/* Magnitude Distribution */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-secondary)' }}>MAGNITUDE BANDS</h3>
            <PieChart size={16} color="var(--text-secondary)" />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {Object.entries(categories).map(([label, count]) => (
              <div key={label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  <span style={{ textTransform: 'uppercase' }}>{label}</span>
                  <span>{((count / total) * 100).toFixed(1)}%</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ 
                    width: `${(count / total) * 100}%`, 
                    height: '100%', 
                    background: label === 'major' ? 'var(--accent-danger)' : label === 'moderate' ? 'var(--accent-warning)' : 'var(--accent-primary)',
                    transition: 'width 1s ease-out'
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Story Section */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ flex: 1, background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', color: 'white', position: 'relative', overflow: 'hidden' }}>
            <Activity style={{ position: 'absolute', right: '-20px', bottom: '-20px', width: '200px', height: '200px', opacity: 0.1, color: 'white', pointerEvents: 'none' }} />
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem' }}>The Tectonic Story</h3>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, lineHeight: 1.6, maxWidth: '80%' }}>
              In the last 24 hours, the global seismic network recorded {total} events. 
              The most significant activity occurred near {data.sort((a,b) => b.properties.mag - a.properties.mag)[0]?.properties.place}, 
              highlighting the ongoing movement of major tectonic plates. Monitor these trends to understand our planet's pulse.
            </p>
            <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                onClick={onToggleRiskMap}
                style={{ background: showRiskMap ? 'var(--accent-warning)' : 'white', color: showRiskMap ? 'white' : 'var(--accent-primary)', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}
              >
                {showRiskMap ? 'Hide Risk Maps' : 'View Risk Maps'}
              </button>
              {showRiskMap && (
                <button 
                  onClick={onToggleMajorPlates}
                  style={{ background: showMajorPlatesOnly ? 'rgba(255,100,100,0.8)' : 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  {showMajorPlatesOnly ? 'Showing Major Lines' : 'Filter Major Plates'}
                </button>
              )}
              <button 
                onClick={onOpenHistorical}
                style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', marginLeft: 'auto' }}
              >
                Historical Comparison
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Storytelling;
