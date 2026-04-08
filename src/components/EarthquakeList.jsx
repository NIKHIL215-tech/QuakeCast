import React from 'react';
import { MapPin, Clock, ChevronRight } from 'lucide-react';

const EarthquakeList = ({ data, onEventSelect, selectedEventId }) => {
  const sortedData = [...data].sort((a, b) => b.properties.time - a.properties.time);

  const formatTime = (timestamp) => {
    const now = new Date();
    const then = new Date(timestamp);
    const diff = Math.floor((now - then) / 1000 / 60); // minutes

    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return then.toLocaleDateString();
  };

  const getMagnitudeClass = (mag) => {
    if (mag >= 6) return '#fee2e2';
    if (mag >= 4) return '#fef3c7';
    return '#dbeafe';
  };
  
  const getMagnitudeTextColor = (mag) => {
    if (mag >= 6) return '#ef4444';
    if (mag >= 4) return '#f59e0b';
    return '#3b82f6';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', borderLeft: '1px solid var(--border-color)', background: 'white' }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Live Event Feed</h2>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Retrieved from USGS Real-time</p>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {sortedData.map((event) => (
          <div
            key={event.id}
            onClick={() => onEventSelect(event)}
            style={{
              padding: '1rem 1.5rem',
              borderBottom: '1px solid var(--border-color)',
              cursor: 'pointer',
              background: selectedEventId === event.id ? '#f8fafc' : 'transparent',
              transition: 'background 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            <div style={{
              minWidth: '3.5rem',
              height: '3.5rem',
              borderRadius: '0.75rem',
              background: getMagnitudeClass(event.properties.mag),
              color: getMagnitudeTextColor(event.properties.mag),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.125rem'
            }}>
              {event.properties.mag.toFixed(1)}
            </div>
            
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                {event.properties.place.split('of ').pop()}
              </h3>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={12} /> {event.geometry.coordinates[2].toFixed(1)} km
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Clock size={12} /> {formatTime(event.properties.time)}
                </span>
              </div>
            </div>

            <ChevronRight size={16} color="var(--border-color)" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EarthquakeList;
