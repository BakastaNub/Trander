import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants';
import { ConversionResult } from '../types';

interface ResultCardProps {
  result: ConversionResult | null;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  if (!result) {
    return null;
  }

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>USDT</Text>
        <Text style={styles.value}>{result.usdtAmount.toFixed(2)}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.label}>Precio P2P</Text>
        <Text style={styles.valueSecondary}>
          ${result.p2pPrice.toFixed(2)} USD/USDT
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.label}>Total USD</Text>
        <Text style={[styles.value, styles.highlight]}>
          ${result.totalUSD.toFixed(2)}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.label}>Total EUR</Text>
        <Text style={[styles.value, styles.highlight]}>
          €{result.totalEUR.toFixed(2)}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Actualizado: {new Date(result.timestamp).toLocaleTimeString()}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  value: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '600',
  },
  valueSecondary: {
    color: COLORS.text,
    fontSize: 16,
  },
  highlight: {
    color: COLORS.primary,
    fontSize: 22,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  footer: {
    marginTop: 8,
    alignItems: 'center',
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
});
