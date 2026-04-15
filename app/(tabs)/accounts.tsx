'use client';

import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import api from '../../src/services/api';

const TYPE_CONFIG: any = { cash: { label: 'Cash', color: '#00ff80' }, bank: { label: 'Bank', color: '#3b82f6' }, ewallet: { label: 'E-Wallet', color: '#f59e0b' } };
const formatCurrency = (amount: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);

export default function Accounts() {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/v1/accounts').then(r => setAccounts(r.data.data)).catch(e => console.log('Error:', e)).finally(() => setLoading(false));
  }, []);

  const renderItem = ({ item }: any) => {
    const typeConf = TYPE_CONFIG[item.type] || TYPE_CONFIG.cash;
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}><Text style={styles.cardTitle}>{item.name}</Text><View style={[styles.badge, { backgroundColor: typeConf.color + '20' }]}><Text style={[styles.badgeText, { color: typeConf.color }]}>{typeConf.label}</Text></View></View>
        <Text style={styles.balance}>{formatCurrency(item.balance)}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.title}>Akun</Text><Text style={styles.subtitle}>Kelola akun keuangan</Text></View>
      <FlatList data={accounts} renderItem={renderItem} keyExtractor={(item) => item.id.toString()} contentContainerStyle={styles.list} ListEmptyComponent={<Text style={styles.empty}>Belum ada akun</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 16, color: '#888', marginTop: 4 },
  list: { paddingHorizontal: 24 },
  card: { backgroundColor: '#1a1a1a', borderRadius: 16, padding: 20, marginBottom: 12 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#fff' },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: 12, fontWeight: '600' },
  balance: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  empty: { color: '#888', textAlign: 'center', marginTop: 40 },
});