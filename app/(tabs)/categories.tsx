import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  RefreshControl, 
  Alert,
  TouchableOpacity 
} from 'react-native';
import { AppCard, EmptyState, LoadingSpinner, AppButton, AppInput, AppModal } from '../../src/components/ui';
import { useCategories } from '../../src/hooks';
import { Category } from '../../src/types';

export default function CategoriesScreen() {
  const { 
    categories, 
    incomeCategories, 
    expenseCategories,
    isLoading, 
    error, 
    refresh, 
    createCategory, 
    deleteCategory 
  } = useCategories();
  
  const [refreshing, setRefreshing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<'income' | 'expense'>('expense');

  const handleRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) {
      Alert.alert('Error', 'Please enter category name');
      return;
    }

    try {
      await createCategory({ name: newCategoryName, type: newCategoryType });
      setShowAddModal(false);
      setNewCategoryName('');
      setNewCategoryType('expense');
      Alert.alert('Success', 'Category added successfully');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to add category');
    }
  };

  const handleDeleteCategory = async (id: number) => {
    Alert.alert(
      'Delete Category',
      'Are you sure you want to delete this category?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteCategory(id);
              Alert.alert('Success', 'Category deleted');
            } catch (error: any) {
              Alert.alert('Error', 'Failed to delete category');
            }
          }
        },
      ]
    );
  };

  const renderCategoryItem = (category: Category) => (
    <TouchableOpacity 
      key={category.id}
      style={styles.categoryItem}
      onLongPress={() => handleDeleteCategory(category.id)}
    >
      <View style={styles.categoryLeft}>
        <View style={[
          styles.categoryIcon, 
          { backgroundColor: category.type === 'income' ? '#d1fae5' : '#fee2e2' }
        ]}>
          <Text style={styles.categoryIconText}>{category.name.charAt(0)}</Text>
        </View>
        <View>
          <Text style={styles.categoryName}>{category.name}</Text>
          <Text style={styles.categoryType}>
            {category.type === 'income' ? 'Income' : 'Expense'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (isLoading && !refreshing) {
    return <LoadingSpinner fullScreen message="Loading categories..." />;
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
          <Text style={styles.title}>Categories</Text>
          <Text style={styles.subtitle}>{categories.length} categories</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Income</Text>
          {incomeCategories.length > 0 ? (
            incomeCategories.map(renderCategoryItem)
          ) : (
            <EmptyState 
              title="No Income Categories" 
              message="Add income categories"
              icon="💰"
            />
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Expense</Text>
          {expenseCategories.length > 0 ? (
            expenseCategories.map(renderCategoryItem)
          ) : (
            <EmptyState 
              title="No Expense Categories" 
              message="Add expense categories"
              icon="💸"
            />
          )}
        </View>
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
        title="Add Category"
      >
        <View>
          <Text style={styles.typeLabel}>Type</Text>
          <View style={styles.typeSelector}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                newCategoryType === 'expense' && styles.typeButtonActive,
              ]}
              onPress={() => setNewCategoryType('expense')}
            >
              <Text style={[
                styles.typeButtonText,
                newCategoryType === 'expense' && styles.typeButtonTextActive,
              ]}>Expense</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                newCategoryType === 'income' && styles.typeButtonActiveIncome,
              ]}
              onPress={() => setNewCategoryType('income')}
            >
              <Text style={[
                styles.typeButtonText,
                newCategoryType === 'income' && styles.typeButtonTextActive,
              ]}>Income</Text>
            </TouchableOpacity>
          </View>

          <AppInput
            label="Category Name"
            placeholder="Enter category name"
            value={newCategoryName}
            onChangeText={setNewCategoryName}
          />

          <AppButton
            title="Add Category"
            onPress={handleAddCategory}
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
    marginBottom: 24,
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryIconText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
  },
  categoryType: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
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
  typeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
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
    backgroundColor: '#ef4444',
    borderColor: '#ef4444',
  },
  typeButtonActiveIncome: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  typeButtonTextActive: {
    color: '#ffffff',
  },
  submitButton: {
    marginTop: 16,
  },
});