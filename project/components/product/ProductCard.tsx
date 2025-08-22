import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { Star, ShoppingBag } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { useAppDispatch } from '@/redux/hooks';
import { addToCart } from '@/redux/slices/cartSlice';
import Animated, { FadeInUp } from 'react-native-reanimated';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  gridView: boolean;
  index?: number;
}

export default function ProductCard({ product, onPress, gridView, index = 0 }: ProductCardProps) {
  const dispatch = useAppDispatch();
  
  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0],
      quantity: 1,
    }));
  };

  if (gridView) {
    return (
      <Animated.View 
        entering={FadeInUp.delay(index * 100).duration(500)}
        style={styles.gridContainer}
      >
        <TouchableOpacity 
          style={styles.gridCard}
          onPress={onPress}
          activeOpacity={0.7}
        >
          <Image source={{ uri: product.images[0] }} style={styles.gridImage} />
          <View style={styles.gridDetails}>
            <Text style={styles.gridTitle} numberOfLines={1}>{product.title}</Text>
            <Text style={styles.gridBrand}>{product.brand}</Text>
            <View style={styles.gridFooter}>
              <Text style={styles.gridPrice}>${product.price.toFixed(2)}</Text>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={handleAddToCart}
              >
                <ShoppingBag size={16} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View 
      entering={FadeInUp.delay(index * 100).duration(500)}
      style={styles.listContainer}
    >
      <TouchableOpacity 
        style={styles.listCard}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Image source={{ uri: product.images[0] }} style={styles.listImage} />
        <View style={styles.listDetails}>
          <Text style={styles.listTitle} numberOfLines={2}>{product.title}</Text>
          <Text style={styles.listBrand}>{product.brand}</Text>
          <View style={styles.listRating}>
            <Star size={14} color={Colors.accent[500]} fill={Colors.accent[500]} />
            <Text style={styles.listRatingText}>{product.rating}</Text>
          </View>
          <View style={styles.listFooter}>
            <Text style={styles.listPrice}>${product.price.toFixed(2)}</Text>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={handleAddToCart}
            >
              <ShoppingBag size={16} color={Colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    width: '50%',
    padding: 8,
  },
  gridCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: Colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  gridImage: {
    width: '100%',
    height: 150,
    resizeMode: 'contain',
    backgroundColor: Colors.gray[50],
  },
  gridDetails: {
    padding: 12,
  },
  gridTitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  gridBrand: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: Colors.gray[600],
    marginBottom: 8,
  },
  gridFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gridPrice: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: Colors.primary[600],
  },
  listContainer: {
    width: '100%',
    padding: 8,
  },
  listCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: Colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  listImage: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    backgroundColor: Colors.gray[50],
  },
  listDetails: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  listTitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  listBrand: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: Colors.gray[600],
    marginBottom: 4,
  },
  listRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  listRatingText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: Colors.gray[700],
    marginLeft: 4,
  },
  listFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listPrice: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.primary[600],
  },
  addButton: {
    backgroundColor: Colors.primary[600],
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});