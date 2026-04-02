import { parseISO, isSameDay } from 'date-fns';
import { SensorRecord } from '../services/api';

export interface ChartData {
  labels: string[];
  datasets: {
    data: number[];
  }[];
}

export const processChartData = (data: SensorRecord[], selectedDate: Date): ChartData => {
  const counts = new Array(24).fill(0);
  
  data.forEach(record => {
    const recordDate = parseISO(record.timestamp);
    if (isSameDay(recordDate, selectedDate)) {
      const hour = recordDate.getHours();
      counts[hour]++;
    }
  });

  // Only show labels for every 3rd hour to avoid cluttering the UI
  const labels = Array.from({ length: 24 }, (_, i) => 
    i % 3 === 0 ? `${i.toString().padStart(2, '0')}:00` : ''
  );

  return {
    labels,
    datasets: [{ data: counts }],
  };
};

export const filterByDate = (data: SensorRecord[], selectedDate: Date): SensorRecord[] => {
  return data.filter(record => isSameDay(parseISO(record.timestamp), selectedDate));
};
