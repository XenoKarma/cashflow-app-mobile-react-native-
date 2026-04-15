import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  RefreshControl, 
  Alert,
  TouchableOpacity 
} from 'react-native';
import { TransactionItem, EmptyState, LoadingSpinner, AppButton, AppInput, AppModal } from '../../src/components/ui';
import { useTransactions, useCategories } from '../../src/hooks';
import { TransactionRequest } from '../../src/types';

export default function TransactionsScreen() {
  const { transactions, isLoading, error, refresh, createTransaction, deleteTransaction } = useTransactions();
  const { categories, incomeCategories, expenseCategories } = useCategories();
  
  const [refreshing, setRefreshing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTransaction, setNewTransaction] = useState<TransactionRequest>({
    amount: 0,
    description: '',
    type: 'expense',
    category_id: 0,
    date: new Date().toISOString().split('T')[0],
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  const handleAddTransaction = async () => {
    if (!newTransaction.description || !newTransaction.amount || !newTransaction.category_id) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    try {
      await createTransaction(newTransaction);
      setShowAddModal(false);
      setNewTransaction({
        amount: 0,
        description: '',
        type: 'expense',
        category_id: 0,
        date: new Date().toISOString().split('T')[0],
      });
      Alert.alert('Success', 'Transaction added successfully');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to add transaction');
    }
  };

  const handleDeleteTransaction = async (id: number) => {
    Alert.alert(
      'Delete Transaction',
      'Are you sure you want to delete this transaction?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTransaction(id);
              Alert.alert('Success', 'Transaction deleted');
            } catch (error: any) {
              Alert.alert('Error', 'Failed to delete transaction');
            }
          }
        },
      ]
    );
  };

  if (isLoading && !refreshing) {
    return <LoadingSpinner fullScreen message="Loading transactions..." />;
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={['#6366f1']} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.title}>Transactions</Text>
          <Text style={styles.subtitle}>{transactions.length} items</Text>
        </View>

        {transactions.length > 0 ? (
          transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onDelete={() => handleDeleteTransaction(transaction.id)}
            />
          ))
        ) : (
          <EmptyState
            title="No Transactions"
            message="Add your first transaction to get started"
            icon="📝"
          />
        )}
      </ScrollView>

      <View style={styles.fabContainer}>
        <TouchableOpacity 
          style={styles.fab}
          onPress={() => setShowAddModal(true)}
        >
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      </View>

      <AppModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add Transaction"
      >
        <View>
          <View style={styles.typeSelector}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                newTransaction.type === 'expense' && styles.typeButtonActive,
              ]}
              onPress={() => setNewTransaction({ ...newTransaction, type: 'expense', category_id: 0 })}
            >
              <Text style={[
                styles.typeButtonText,
                newTransaction.type === 'expense' && styles.typeButtonTextActive,
              ]}>Expense</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                newTransaction.type === 'income' && styles.typeButtonActive,
              ]}
              onPress={() => setNewTransaction({ ...newTransaction, type: 'income', category_id: 0 })}
            >
              <Text style={[
                styles.typeButtonText,
                newTransaction.type === 'income' && styles.typeButtonTextActive,
              ]}>Income</Text>
            </TouchableOpacity>
          </View>

          <AppInput
            label="Amount"
            placeholder="Enter amount"
            value={newTransaction.amount > 0 ? newTransaction.amount.toString() : ''}
            onChangeText={(text) => setNewTransaction({ ...newTransaction, amount: Number(text) })}
            keyboardType="numeric"
          />

          <AppInput
            label="Description"
            placeholder="Enter description"
            value={newTransaction.description}
            onChangeText={(text) => setNewTransaction({ ...newTransaction, description: text })}
          />

          <Text style={styles.categoryLabel}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {(newTransaction.type === 'income' ? incomeCategories : expenseCategories).map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryChip,
                  newTransaction.category_id === category.id && styles.categoryChipActive,
                ]}
                onPress={() => setNewTransaction({ ...newTransaction, category_id: category.id })}
              >
                <Text style={[
                  styles.categoryChipText,
                  newTransaction.category_id === category.id && styles.categoryChipTextActive,
                ]}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <AppButton
            title="Add Transaction"
            onPress={handleAddTransaction}
            fullWidth
            style={styles.submitButton}
          />
        </View>
      </AppModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 24,
    right: 24,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    fontSize: 28,
    color: '#ffffff',
    fontWeight: '300',
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  typeButtonTextActive: {
    color: '#ffffff',
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  categoryScroll: {
    marginBottom: 16,
  },
  categoryChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: '#6366f1',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#374151',
  },
  categoryChipTextActive: {
    color: '#ffffff',
  },
  submitButton: {
    marginTop: 16,
  },
});