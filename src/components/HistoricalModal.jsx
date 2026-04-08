import React, { useEffect, useState } from 'react';
import { X, TrendingUp, AlertTriangle, Activity, MapPin, CalendarDays, Info } from 'lucide-react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { fetchHistoricalData } from '../services/api';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '0.5rem', padding: '1rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
        <p style={{ fontWeight: 700, margin: '0 0 0.5rem 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>{label}</p>
        <p style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', margin: '0.25rem 0' }}>M5.0 - 5.9: <b>{data.count5}</b></p>
        <p style={{ color: 'var(--accent-warning)', fontSize: '0.875rem', margin: '0.25rem 0' }}>M6.0 - 6.9: <b>{data.count6}</b></p>
        <p style={{ color: 'var(--accent-danger)', fontSize: '0.875rem', margin: '0.25rem 0' }}>M7.0+: <b>{data.count7}</b></p>
        
        {data.maxMag > 0 && (
          <div style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid #e2e8f0' }}>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 700 }}>PEAK EVENT</p>
            <p style={{ margin: '0.25rem 0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
               M {data.maxMag}
            </p>
            <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b', maxWidth: '200px' }}>{data.peakPlace}</p>
          </div>
        )}
      </div>
    );
  }
  return null;
};

const HistoricalModal = ({ onClose }) => {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState({ totalEvents: 0, globalMax: 0, maxPlace: '', maxDay: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const result = await fetchHistoricalData();
      
      if (result.features) {
        const dailyCounts = {};
        
        for (let i = 29; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const dateStr = d.toISOString().split('T')[0];
          dailyCounts[dateStr] = { date: dateStr, count5: 0, count6: 0, count7: 0, maxMag: 0, peakPlace: '' };
        }

        let tempMaxMag = 0;
        let tempMaxPlace = '';
        let tempMaxDay = '';
        let totalCount = 0;

        result.features.forEach(feat => {
          totalCount++;
          const dateStr = new Date(feat.properties.time).toISOString().split('T')[0];
          const mag = feat.properties.mag;
          
          if (mag > tempMaxMag) {
            tempMaxMag = mag;
            tempMaxPlace = feat.properties.place;
            tempMaxDay = dateStr;
          }

          if (dailyCounts[dateStr]) {
            if (mag >= 7.0) dailyCounts[dateStr].count7 += 1;
            else if (mag >= 6.0) dailyCounts[dateStr].count6 += 1;
            else if (mag >= 5.0) dailyCounts[dateStr].count5 += 1;

            if (mag > dailyCounts[dateStr].maxMag) {
              dailyCounts[dateStr].maxMag = mag;
              dailyCounts[dateStr].peakPlace = feat.properties.place;
            }
          }
        });
        
        setData(Object.values(dailyCounts));
        setSummary({ totalEvents: totalCount, globalMax: tempMaxMag, maxPlace: tempMaxPlace, maxDay: tempMaxDay });
      }
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,10,30,0.6)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '1000px', background: 'white', display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <TrendingUp size={24} color="var(--accent-primary)" />
            30-Day Historical Tectonic Analytics
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <X size={24} />
          </button>
        </div>
        
        {loading ? (
          <div style={{ padding: '8rem 0', textAlign: 'center', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid var(--accent-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
            <p>Aggregating Deep Tectonic Records...</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto' }}>
            {/* Quick Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Activity size={32} color="var(--accent-primary)" opacity={0.6} />
                <div>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', margin: '0 0 0.25rem 0' }}>MAJOR EVENTS (M5.0+)</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, color: '#1e293b' }}>{summary.totalEvents}</p>
                </div>
              </div>
              <div style={{ background: '#fffbeb', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #fde68a', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <AlertTriangle size={32} color="#b45309" opacity={0.6} />
                <div>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#92400e', margin: '0 0 0.25rem 0' }}>30-DAY PEAK MAGNITUDE</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, color: '#b45309' }}>M {summary.globalMax}</p>
                  <p style={{ fontSize: '0.65rem', margin: 0, color: '#92400e', textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden', maxWidth: '180px' }}>{summary.maxPlace}</p>
                </div>
              </div>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <CalendarDays size={32} color="var(--text-secondary)" opacity={0.6} />
                <div>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', margin: '0 0 0.25rem 0' }}>MOST ACTIVE REGION DATE</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: '#1e293b' }}>{new Date(summary.maxDay).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            <div style={{ padding: '0', position: 'relative', flex: 1, minHeight: '350px' }}>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{fontSize: 11}} tickMargin={12} stroke="var(--text-secondary)" minTickGap={30} tickFormatter={(str) => { const parts = str.split('-'); return `${parts[1]}/${parts[2]}`; }} />
                  <YAxis yAxisId="left" tick={{fontSize: 12}} stroke="var(--text-secondary)" allowDecimals={false} />
                  <YAxis yAxisId="right" orientation="right" tick={{fontSize: 12}} stroke="#b45309" domain={[4, 'dataMax + 1']} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '0.85rem', paddingTop: '10px' }} />
                  <Bar yAxisId="left" dataKey="count5" stackId="a" name="M 5.0 - 5.9" fill="var(--accent-primary)" barSize={20} radius={[0, 0, 0, 0]} />
                  <Bar yAxisId="left" dataKey="count6" stackId="a" name="M 6.0 - 6.9" fill="var(--accent-warning)" />
                  <Bar yAxisId="left" dataKey="count7" stackId="a" name="M 7.0+" fill="var(--accent-danger)" radius={[4, 4, 0, 0]} />
                  <Line yAxisId="right" type="monotone" name="Daily Peak Mag" dataKey="maxMag" stroke="#b45309" strokeWidth={3} dot={{r: 4, fill: '#fff', strokeWidth: 2}} activeDot={{r: 6}} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div style={{ marginTop: '2rem', padding: '1rem', background: '#e0f2fe', borderRadius: '0.5rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: '#0369a1' }}>
              <Info size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <p style={{ fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
                <b>Analytical Breakdown:</b> The stacked bars visualize the total volume of significant tectonic events per day, categorized by severity. The orange trendline securely tracks the absolute peak magnitude tremor that shook the earth on that given day. Hover over any node to unearth exactly where the largest fault movement originated.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoricalModal;
