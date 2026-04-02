import React, { useState, useEffect, useCallback } from 'react';
import { 
  StyleSheet, 
  View, 
  ScrollView, 
  RefreshControl, 
  SafeAreaView, 
  StatusBar,
  Platform
} from 'react-native';
import { 
  Provider as PaperProvider, 
  Appbar, 
  Card, 
  Title, 
  Paragraph, 
  ActivityIndicator, 
  Text,
  Button,
  MD3LightTheme
} from 'react-native-paper';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar } from 'lucide-react-native';

import { fetchSensorData, SensorRecord } from './src/services/api';
import { processChartData, filterByDate } from './src/utils/dataProcessing';
import SensorChart from './src/components/SensorChart';
import SensorTable from './src/components/SensorTable';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#0a84ff',
    secondary: '#5856d6',
  },
};

export default function App() {
  const [data, setData] = useState<SensorRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const sensorData = await fetchSensorData();
      setData(sensorData);
    } catch (err) {
      setError('Falha ao carregar dados do sensor.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadData();
  }, [loadData]);

  const onDateChange = (event: DateTimePickerEvent, date?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (date) {
      setSelectedDate(date);
    }
  };

  const filteredData = filterByDate(data, selectedDate);
  const chartData = processChartData(data, selectedDate);
  const totalActivations = filteredData.length;

  return (
    <PaperProvider theme={theme}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0a84ff" />
        <Appbar.Header style={styles.header}>
          <Appbar.Content title="Dashboard Sensor" titleStyle={styles.headerTitle} />
          <Appbar.Action icon="refresh" color="white" onPress={onRefresh} />
        </Appbar.Header>

        <ScrollView 
          style={styles.content}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {/* Date Selector */}
          <View style={styles.dateSelector}>
            <Button 
              mode="outlined" 
              onPress={() => setShowDatePicker(true)}
              icon={() => <Calendar size={20} color="#0a84ff" />}
              style={styles.dateButton}
            >
              {format(selectedDate, "dd 'de' MMMM", { locale: ptBR })}
            </Button>
            {showDatePicker && (
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display="default"
                onChange={onDateChange}
                maximumDate={new Date()}
              />
            )}
          </View>

          {loading && !refreshing ? (
            <ActivityIndicator animating={true} size="large" style={styles.loader} />
          ) : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
              <Button mode="contained" onPress={loadData}>Tentar Novamente</Button>
            </View>
          ) : (
            <>
              {/* Summary Card */}
              <Card style={styles.card}>
                <Card.Content>
                  <Title>Resumo do Dia</Title>
                  <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                      <Text style={styles.statLabel}>Total de Ativações</Text>
                      <Text style={styles.statValue}>{totalActivations}</Text>
                    </View>
                  </View>
                </Card.Content>
              </Card>

              {/* Chart Component */}
              <Card style={styles.card}>
                <SensorChart data={chartData} />
              </Card>

              {/* Table Component */}
              <SensorTable data={filteredData} />
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
  },
  header: {
    backgroundColor: '#0a84ff',
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  dateSelector: {
    padding: 16,
    alignItems: 'center',
  },
  dateButton: {
    width: '100%',
    backgroundColor: 'white',
  },
  card: {
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    elevation: 4,
    backgroundColor: 'white',
  },
  loader: {
    marginTop: 100,
  },
  errorContainer: {
    padding: 32,
    alignItems: 'center',
  },
  errorText: {
    color: '#ff3b30',
    marginBottom: 16,
    textAlign: 'center',
  },
  statsContainer: {
    marginTop: 8,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0a84ff',
  },
});
