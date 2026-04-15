import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import React from 'react';
import AppCard from './AppCard';

interface BalanceCardProps {
  title: string;
  amount: number;
  type: 'balance' | 'income' | 'expense';
  className?: string;
}

const getAmountColor = (type: string) => {
  switch (type) {
    case 'income':
      return '#10b981';
    case 'expense':
      return '#ef4444';
    default:
      return '#6366f1';
  }
};

const getIcon = (type: string) => {
  switch (type) {
    case 'income':
      return '+';
    case 'expense':
      return '-';
    default:
      return '';
  }
};

export const BalanceCard: React.FC<BalanceCardProps> = ({
  title,
  amount,
  type,
  className,
}) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <AppCard className={className} style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.amount, { color: getAmountColor(type) }]}>
        {type !== 'balance' && getIcon(type)} {formatCurrency(amount)}
      </Text>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  amount: {
    fontSize: 24,
    fontWeight: '700',
  },
});

export default BalanceCard;