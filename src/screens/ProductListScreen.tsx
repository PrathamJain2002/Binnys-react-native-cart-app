import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useCartStore } from '../store/cartStore';
import { generateMockProducts, ITEM_HEIGHT } from '../utils/dataGenerator';
import { Product } from '../types';

const ITEMS_PER_PAGE = 50;
const INITIAL_LOAD = 100;

const ProductListScreen: React.FC = () => {
  const { addToCart } = useCartStore();
  const [allProducts] = useState(() => generateMockProducts(5000));
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true);

  // Initialize with first batch
  React.useEffect(() => {
    loadMoreProducts();
  }, []);

  const loadMoreProducts = useCallback(() => {
    if (isLoading || !hasMoreData) return;

    setIsLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      const currentLength = displayedProducts.length;
      const nextBatch = allProducts.slice(currentLength, currentLength + ITEMS_PER_PAGE);
      
      setDisplayedProducts(prev => [...prev, ...nextBatch]);
      setHasMoreData(currentLength + ITEMS_PER_PAGE < allProducts.length);
      setIsLoading(false);
    }, 500);
  }, [displayedProducts.length, allProducts, isLoading, hasMoreData]);

  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    setDisplayedProducts([]);
    setHasMoreData(true);
    
    setTimeout(() => {
      const initialBatch = allProducts.slice(0, INITIAL_LOAD);
      setDisplayedProducts(initialBatch);
      setHasMoreData(INITIAL_LOAD < allProducts.length);
      setIsRefreshing(false);
    }, 1000);
  }, [allProducts]);

  const handleAddToCart = useCallback((product: Product) => {
    addToCart(product);
  }, [addToCart]);

  // Optimized getItemLayout for better performance
  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  // Memoized render item for better performance
  const renderItem = useCallback(({ item }: { item: Product }) => (
    <ProductItem
      product={item}
      onAddToCart={handleAddToCart}
    />
  ), [handleAddToCart]);

  // Memoized key extractor
  const keyExtractor = useCallback((item: Product) => item.id.toString(), []);

  // Memoized footer component
  const renderFooter = useCallback(() => {
    if (!isLoading) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#007AFF" />
        <Text style={styles.footerText}>Loading more products...</Text>
      </View>
    );
  }, [isLoading]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Products ({displayedProducts.length} of {allProducts.length})</Text>
      </View>
      
      <FlatList
        data={displayedProducts}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        windowSize={10} // Optimize for performance
        maxToRenderPerBatch={20} // Render 20 items per batch
        updateCellsBatchingPeriod={50} // Update every 50ms
        removeClippedSubviews={true} // Remove off-screen items
        initialNumToRender={20} // Render 20 items initially
        onEndReached={loadMoreProducts}
        onEndReachedThreshold={0.5} // Load more when 50% from end
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            colors={['#007AFF']}
            tintColor="#007AFF"
          />
        }
        style={styles.list}
      />
    </View>
  );
};

interface ProductItemProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductItem: React.FC<ProductItemProps> = React.memo(({ product, onAddToCart }) => (
  <View style={styles.productItem}>
    <Image source={{ uri: product.image }} style={styles.productImage} />
    <View style={styles.productInfo}>
      <Text style={styles.productTitle} numberOfLines={2}>
        {product.title}
      </Text>
      <Text style={styles.productCategory}>{product.category}</Text>
      <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
      <View style={styles.ratingContainer}>
        <Text style={styles.rating}>⭐ {product.rating.rate}</Text>
        <Text style={styles.ratingCount}>({product.rating.count})</Text>
      </View>
    </View>
    <TouchableOpacity
      style={styles.addButton}
      onPress={() => onAddToCart(product)}
    >
      <Text style={styles.addButtonText}>Add to Cart</Text>
    </TouchableOpacity>
  </View>
));

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  list: {
    flex: 1,
  },
  productItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 4,
    padding: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    color: '#FFA500',
    marginRight: 4,
  },
  ratingCount: {
    fontSize: 12,
    color: '#666',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  footerLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  footerText: {
    marginLeft: 8,
    color: '#666',
    fontSize: 14,
  },
});

export default ProductListScreen;
