const BASE_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary';

export const fetchAllDay = async () => {
  try {
    const response = await fetch(`${BASE_URL}/all_day.geojson`);
    if (!response.ok) throw new Error('API request failed');
    return await response.json();
  } catch (error) {
    console.error('Error fetching earthquake data:', error);
    return { features: [] };
  }
};

export const fetchSignificantMonth = async () => {
  try {
    const response = await fetch(`${BASE_URL}/significant_month.geojson`);
    if (!response.ok) throw new Error('API request failed');
    return await response.json();
  } catch (error) {
    console.error('Error fetching significant data:', error);
    return { features: [] };
  }
};

export const fetchHistoricalData = async () => {
  try {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 30);
    const endStr = end.toISOString().split('T')[0];
    const startStr = start.toISOString().split('T')[0];
    
    // Fetch earthquakes above magnitude 5 for the last 30 days
    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${startStr}&endtime=${endStr}&minmagnitude=5`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Historical API request failed');
    return await response.json();
  } catch (error) {
    console.error('Error fetching historical data:', error);
    return { features: [] };
  }
};

export const fetchTectonicPlates = async () => {
  try {
    const response = await fetch('https://raw.githubusercontent.com/fraxen/tectonicplates/master/GeoJSON/PB2002_boundaries.json');
    if (!response.ok) throw new Error('Failed to fetch tectonic plates');
    return await response.json();
  } catch (error) {
    console.error('Error fetching tectonic plates:', error);
    return { features: [] };
  }
};
