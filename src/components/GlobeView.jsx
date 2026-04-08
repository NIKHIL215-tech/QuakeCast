import React, { useEffect, useRef } from 'react';
import Globe from 'react-globe.gl';

const GlobeView = ({ data, onEventSelect }) => {
  const globeEl = useRef();

  useEffect(() => {
    // Auto-rotate
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
      globeEl.current.controls().enableZoom = false; // Prevent scroll trapping
      
      // Center the globe view to the equator rather than the North Pole
      // Altitude adjusted to 3.0 for the fine-tuned container width
      globeEl.current.pointOfView({ lat: 20, lng: 0, altitude: 3.0 }, 0);
    }
  }, []);

  const handleZoomIn = () => {
    if (globeEl.current) {
      const currentAlti = globeEl.current.pointOfView().altitude;
      globeEl.current.pointOfView({ altitude: Math.max(0.1, currentAlti - 0.5) }, 250);
    }
  };

  const handleZoomOut = () => {
    if (globeEl.current) {
      const currentAlti = globeEl.current.pointOfView().altitude;
      globeEl.current.pointOfView({ altitude: Math.min(4, currentAlti + 0.5) }, 250);
    }
  };


  const getMagnitudeColor = (mag) => {
    if (mag >= 6) return '#ef4444'; // Danger
    if (mag >= 4) return '#f59e0b'; // Warning
    return '#3b82f6'; // Info
  };

  const processedData = data.map(feat => ({
    lat: feat.geometry.coordinates[1],
    lng: feat.geometry.coordinates[0],
    size: Math.pow(feat.properties.mag, 2) / 20,
    color: getMagnitudeColor(feat.properties.mag),
    label: feat.properties.place,
    mag: feat.properties.mag,
    id: feat.id
  }));

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div style={{ width: '115%', height: '120%', position: 'absolute', top: '-12%', left: '-12.5%' }}>
        <Globe
          ref={globeEl}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
          pointsData={processedData}
          pointLat="lat"
          pointLng="lng"
          pointColor="color"
          pointRadius="size"
          pointAltitude={0.01}
          pointLabel="label"
          onPointClick={(point) => onEventSelect(data.find(d => d.id === point.id))}
          ringData={processedData.filter(d => d.mag > 5)}
          ringLat="lat"
          ringLng="lng"
          ringColor="color"
          ringMaxRadius={10}
          ringPropagationSpeed={2}
          ringRepeatPeriod={1000}
        />
      </div>

      <div style={{
        position: 'absolute',
        top: '2rem',
        right: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        background: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(8px)',
        border: '1px solid var(--border-color)',
        borderRadius: '0.75rem',
        padding: '0.5rem'
      }}>
        <button onClick={handleZoomIn} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: '0.5rem', fontWeight: 800, fontSize: '1.25rem', lineHeight: 1 }}>+</button>
        <div style={{ width: '100%', height: '1px', background: 'var(--border-color)' }}></div>
        <button onClick={handleZoomOut} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: '0.5rem', fontWeight: 800, fontSize: '1.25rem', lineHeight: 1 }}>−</button>
      </div>

      <div style={{
        position: 'absolute',
        bottom: '2rem',
        right: '2rem',
        padding: '1rem',
        borderRadius: '1rem',
        background: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(8px)',
        border: '1px solid var(--border-color)',
        fontSize: '0.75rem',
        fontWeight: 600
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }}></span> M6.0+
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }}></span> M4.0 - 5.9
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6' }}></span> M1.0 - 3.9
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobeView;
