import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StatsSection from './components/StatsSection';
import GlobeView from './components/GlobeView';
import MapView from './components/MapView';
import EarthquakeList from './components/EarthquakeList';
import { fetchAllDay } from './services/api';

import Storytelling from './components/Storytelling';
import HistoricalModal from './components/HistoricalModal';

function App() {
  const [data, setData] = useState([]);
  const [viewMode, setViewMode] = useState('3d');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [lastUpdated, setLastUpdated] = useState('');
  const [loading, setLoading] = useState(true);
  const [showRiskMap, setShowRiskMap] = useState(false);
  const [showMajorPlatesOnly, setShowMajorPlatesOnly] = useState(false);
  const [showHistorical, setShowHistorical] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const result = await fetchAllDay();
    setData(result.features || []);
    setLastUpdated(new Date().toLocaleTimeString());
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100vw', overflowX: 'hidden' }}>
      <Header 
        viewMode={viewMode} 
        setViewMode={setViewMode} 
        lastUpdated={lastUpdated}
        onRefresh={loadData}
      />
      
      <StatsSection data={data} />

      <main style={{ display: 'flex', height: 'calc(100vh - 200px)', minHeight: '600px', overflow: 'hidden' }}>
        <div style={{ flex: 1, position: 'relative', background: '#e2e8f0' }}>
          {loading ? (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <p style={{ marginTop: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Synchronizing Global Data...</p>
              </div>
            </div>
          ) : (
            viewMode === '3d' ? (
              <GlobeView data={data} onEventSelect={setSelectedEvent} showRiskMap={showRiskMap} showMajorPlatesOnly={showMajorPlatesOnly} />
            ) : (
              <MapView data={data} onEventSelect={setSelectedEvent} showRiskMap={showRiskMap} showMajorPlatesOnly={showMajorPlatesOnly} />
            )
          )}
        </div>

        <div style={{ width: '400px', flexShrink: 0 }}>
          <EarthquakeList 
            data={data} 
            onEventSelect={setSelectedEvent} 
            selectedEventId={selectedEvent?.id} 
          />
        </div>
      </main>

      <Storytelling 
        data={data} 
        showRiskMap={showRiskMap}
        showMajorPlatesOnly={showMajorPlatesOnly}
        onToggleRiskMap={() => setShowRiskMap(!showRiskMap)}
        onToggleMajorPlates={() => setShowMajorPlatesOnly(!showMajorPlatesOnly)}
        onOpenHistorical={() => setShowHistorical(true)}
      />

      {showHistorical && <HistoricalModal onClose={() => setShowHistorical(false)} />}

      {/* Footer */}
      <footer style={{ 
        height: '60px', 
        background: 'white', 
        borderTop: '1px solid var(--border-color)', 
        display: 'flex', 
        alignItems: 'center', 
        padding: '0 2rem',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--accent-info)' }}>●</span> SYSTEM STATUS: OPTIMAL
          </p>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            DATA SOURCE: USGS EARTHQUAKE HAZARDS PROGRAM
          </p>
        </div>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
          &copy; 2026 QUAKECAST ANALYTICS
        </div>
      </footer>
    </div>
  );
}

export default App;
