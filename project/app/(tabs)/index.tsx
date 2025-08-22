import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { Filter, Grid3x3, LayoutList, Search, ShoppingBag } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/components/product/ProductCard';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchProducts, setCategory, setSearchQuery } from '@/redux/slices/productSlice';
import CategoryList from '@/components/product/CategoryList';

export default function HomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { products, categories, loading, category, searchQuery } = useAppSelector(state => state.products);
  const [refreshing, setRefreshing] = useState(false);
  const [gridView, setGridView] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const loadProducts = useCallback(async () => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts, category]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  }, [loadProducts]);

  const handleSearch = (text: string) => {
    dispatch(setSearchQuery(text));
  };

  const handleCategorySelect = (selectedCategory: string) => {
    dispatch(setCategory(selectedCategory === category ? '' : selectedCategory));
  };

  const renderProductItem = ({ item }: { item: Product }) => (
    <ProductCard 
      product={item} 
      onPress={() => router.push(`/product/${item.id}`)} 
      gridView={gridView}
    />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.titleContainer}>
        <ShoppingBag size={24} color={Colors.primary[600]} />
        <Text style={styles.title}>ShopEase</Text>
      </View>
      <View style={styles.searchContainer}>
        <Search size={20} color={Colors.gray[500]} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>
      <View style={styles.filtersRow}>
        <TouchableOpacity 
          style={styles.filterButton} 
          onPress={() => setShowFilters(!showFilters)}
        >
          <Filter size={20} color={Colors.gray[700]} />
          <Text style={styles.filterText}>Filters</Text>
        </TouchableOpacity>
        <View style={styles.viewToggle}>
          <TouchableOpacity 
            style={[styles.viewButton, gridView && styles.activeViewButton]} 
            onPress={() => setGridView(true)}
          >
            <Grid3x3 size={20} color={gridView ? Colors.primary[600] : Colors.gray[500]} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.viewButton, !gridView && styles.activeViewButton]} 
            onPress={() => setGridView(false)}
          >
            <LayoutList size={20} color={!gridView ? Colors.primary[600] : Colors.gray[500]} />
          </TouchableOpacity>
        </View>
      </View>
      {showFilters && (
        <CategoryList 
          categories={categories} 
          selectedCategory={category} 
          onSelectCategory={handleCategorySelect} 
        />
      )}
    </View>
  );

  if (loading && !refreshing && products.length === 0) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary[600]} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlashList
        data={products}
        renderItem={renderProductItem}
        estimatedItemSize={200}
        numColumns={gridView ? 2 : 1}
        key={gridView ? 'grid' : 'list'}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary[600]]}
            tintColor={Colors.primary[600]}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.gray[50],
  },
  listContent: {
    padding: 20,
  },
  header: {
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: Colors.gray[900],
    marginLeft: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: Colors.gray[900],
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  filterText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[700],
    marginLeft: 8,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.gray[200],
    overflow: 'hidden',
  },
  viewButton: {
    padding: 8,
    width: 40,
    alignItems: 'center',
  },
  activeViewButton: {
    backgroundColor: Colors.gray[100],
  },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: Colors.gray[600],
  },
});