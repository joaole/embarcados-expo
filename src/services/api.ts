import axios from 'axios';

const API_URL = 'https://embarcados-server.onrender.com';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export interface SensorRecord {
  _id: string;
  device_id: string;
  status: string;
  timestamp: string;
  __v: number;
}

export const fetchSensorData = async (): Promise<SensorRecord[]> => {
  try {
    const response = await api.get<SensorRecord[]>('/api/sensor');
    return response.data;
  } catch (error) {
    console.error('Error fetching sensor data:', error);
    throw error;
  }
};

export default api;
