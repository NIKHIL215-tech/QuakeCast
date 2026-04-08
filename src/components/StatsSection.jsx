import React from 'react';
import { Activity, ShieldAlert, TrendingUp, Waves } from 'lucide-react';

const StatsSection = ({ data }) => {
  if (!data || data.length === 0) return null;

  const totalCount = data.length;
  const magnitudes = data.map(d => d.properties.mag);
  const avgMag = magnitudes.reduce((a, b) => a + b, 0) / totalCount;
  
  const strongest = data.reduce((prev, current) => 
    (prev.properties.mag > current.properties.mag) ? prev : current
  );

  const deepest = data.reduce((prev, current) => 
    (prev.geometry.coordinates[2] > current.geometry.coordinates[2]) ? prev : current
  );

  const stats = [
    {
      label: 'Total Events',
      value: totalCount,
      subValue: 'Last 24 Hours',
      icon: <Activity />,
      color: 'var(--accent-primary)'
    },
    {
      label: 'Strongest',
      value: `M ${strongest.properties.mag.toFixed(1)}`,
      subValue: strongest.properties.place.split('of ').pop(),
      icon: <TrendingUp />,
      color: 'var(--accent-danger)'
    },
    {
      label: 'Avg Magnitude',
      value: avgMag.toFixed(1),
      subValue: 'Regional Average',
      icon: <ShieldAlert />,
      color: 'var(--accent-warning)'
    },
    {
      label: 'Deepest Event',
      value: `${deepest.geometry.coordinates[2].toFixed(0)} km`,
      subValue: deepest.properties.place.split('of ').pop(),
      icon: <Waves />,
      color: 'var(--accent-info)'
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '1.5rem',
      padding: '1.5rem 2rem',
      background: 'white',
      borderBottom: '1px solid var(--border-color)'
    }}>
      {stats.map((stat, idx) => (
        <div key={idx} className="card metric-card" style={{ border: 'none', boxShadow: 'none', padding: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              background: `${stat.color}15`,
              color: stat.color,
              padding: '0.75rem',
              borderRadius: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {stat.icon}
            </div>
            <div>
              <p className="metric-label" style={{ marginBottom: '0.125rem' }}>{stat.label}</p>
              <h3 className="metric-value" style={{ color: 'var(--text-primary)', fontSize: '1.5rem' }}>{stat.value}</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{stat.subValue}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsSection;
