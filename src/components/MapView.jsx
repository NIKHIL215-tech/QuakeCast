import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl, GeoJSON } from 'react-leaflet';
import { fetchTectonicPlates } from '../services/api';
import 'leaflet/dist/leaflet.css';

const MapView = ({ data, onEventSelect, showRiskMap, showMajorPlatesOnly }) => {
  const [platesGeoJson, setPlatesGeoJson] = useState(null);

  useEffect(() => {
    if (showRiskMap && !platesGeoJson) {
      fetchTectonicPlates().then(result => {
        if (result.features) {
          setPlatesGeoJson(result);
        }
      });
    }
  }, [showRiskMap, platesGeoJson]);

  const getMagnitudeColor = (mag) => {
    if (mag >= 6) return '#ef4444';
    if (mag >= 4) return '#f59e0b';
    return '#3b82f6';
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <MapContainer 
        center={[20, 0]} 
        zoom={2} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%', background: '#f8fafc' }}
        zoomControl={false}
        worldCopyJump={true}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <ZoomControl position="bottomright" />
        
        {showRiskMap && platesGeoJson && (
          <GeoJSON 
            data={platesGeoJson} 
            filter={(feature) => {
              if (!showMajorPlatesOnly) return true;
              const majorPlates = ['PA', 'NA', 'EU', 'AF', 'AN', 'SA', 'AU', 'IN'];
              return majorPlates.includes(feature.properties.PlateA) || majorPlates.includes(feature.properties.PlateB);
            }}
            style={(feature) => {
              const majorPlates = ['PA', 'NA', 'EU', 'AF', 'AN', 'SA', 'AU', 'IN'];
              const isMajor = majorPlates.includes(feature.properties.PlateA) || majorPlates.includes(feature.properties.PlateB);
              return { 
                color: isMajor ? '#ff3c3c' : '#3cb4ff', 
                dashArray: isMajor ? '' : '4, 6',
                weight: isMajor ? 2 : 1.5, 
                opacity: isMajor ? 0.8 : 0.6 
              };
            }}
          />
        )}
        
        {[-360, 0, 360].map((offset) => 
          data.map((feat) => (
            <CircleMarker
              key={`${feat.id}-${offset}`}
              center={[feat.geometry.coordinates[1], feat.geometry.coordinates[0] + offset]}
              radius={Math.pow(feat.properties.mag, 1.5) * 2}
              pathOptions={{
                fillColor: getMagnitudeColor(feat.properties.mag),
                color: getMagnitudeColor(feat.properties.mag),
                weight: 1,
                opacity: 0.8,
                fillOpacity: 0.4
              }}
              eventHandlers={{
                click: () => onEventSelect(feat)
              }}
            >
              <Popup>
                <div style={{ padding: '0.5rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>M {feat.properties.mag}</h3>
                  <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>{feat.properties.place}</p>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>
                    {new Date(feat.properties.time).toLocaleString()}
                  </p>
                </div>
              </Popup>
            </CircleMarker>
          ))
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;
