import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { DataTable } from 'react-native-paper';
import { SensorRecord } from '../services/api';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface SensorTableProps {
  data: SensorRecord[];
}

const SensorTable: React.FC<SensorTableProps> = ({ data }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico de Ativações</Text>
      <ScrollView horizontal>
        <DataTable style={styles.table}>
          <DataTable.Header>
            <DataTable.Title style={{ flex: 2 }}>Data e Hora</DataTable.Title>
            <DataTable.Title style={{ flex: 1.5 }}>Dispositivo</DataTable.Title>
            <DataTable.Title style={{ flex: 1 }}>Status</DataTable.Title>
          </DataTable.Header>

          {data.length === 0 ? (
            <DataTable.Row>
              <DataTable.Cell>Nenhum registro para este dia</DataTable.Cell>
            </DataTable.Row>
          ) : (
            data.map((record) => (
              <DataTable.Row key={record._id}>
                <DataTable.Cell style={{ flex: 2 }}>
                  {format(parseISO(record.timestamp), "dd/MM/yyyy HH:mm:ss", { locale: ptBR })}
                </DataTable.Cell>
                <DataTable.Cell style={{ flex: 1.5 }}>{record.device_id}</DataTable.Cell>
                <DataTable.Cell style={{ flex: 1 }}>{record.status}</DataTable.Cell>
              </DataTable.Row>
            ))
          )}
        </DataTable>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  table: {
    width: 450, // Fix width for horizontal scroll if content is too wide
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
});

export default SensorTable;
