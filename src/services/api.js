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
