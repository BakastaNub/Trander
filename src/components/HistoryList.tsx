import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { COLORS } from '../constants';
import { HistoryItem } from '../types';

interface HistoryListProps {
  history: HistoryItem[];
}

export const HistoryList: React.FC<HistoryListProps> = ({ history }) => {
  if (history.length === 0) {
    return null;
  }

  const renderItem = ({ item }: { item: HistoryItem }) => (
    <View style={styles.item}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemAmount}>{item.usdtAmount.toFixed(2)} USDT</Text>
        <Text style={styles.itemTime}>
          {new Date(item.timestamp).toLocaleTimeString()}
        </Text>
      </View>
      <Text style={styles.itemResult}>
        ${item.totalUSD.toFixed(2)} → €{item.totalEUR.toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historial</Text>
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  title: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 12,
  },
  item: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  itemAmount: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  itemTime: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  itemResult: {
    color: COLORS.primary,
    fontSize: 14,
  },
});
