import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';
import { Minus, Plus, Trash2 } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { useAppDispatch } from '@/redux/hooks';
import { removeFromCart, updateQuantity } from '@/redux/slices/cartSlice';

interface CartItemProps {
  item: CartItem;
}

export default function CartItem({ item }: CartItemProps) {
  const dispatch = useAppDispatch();

  const handleQuantityChange = (value: number) => {
    const newQuantity = item.quantity + value;
    if (newQuantity >= 1 && newQuantity <= 10) {
      dispatch(updateQuantity({ id: item.id, quantity: newQuantity, selectedSize: item.selectedSize }));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart({ id: item.id, selectedSize: item.selectedSize }));
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        {item.selectedSize && (
          <Text style={styles.size}>Size: {item.selectedSize}</Text>
        )}
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        <View style={styles.actions}>
          <View style={styles.quantitySelector}>
            <TouchableOpacity 
              style={styles.quantityButton} 
              onPress={() => handleQuantityChange(-1)}
              disabled={item.quantity <= 1}
            >
              <Minus size={16} color={Colors.gray[800]} />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{item.quantity}</Text>
            <TouchableOpacity 
              style={styles.quantityButton} 
              onPress={() => handleQuantityChange(1)}
              disabled={item.quantity >= 10}
            >
              <Plus size={16} color={Colors.gray[800]} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.removeButton} onPress={handleRemove}>
            <Trash2 size={16} color={Colors.error[600]} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
    shadowColor: Colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: Colors.gray[50],
    marginRight: 12,
    resizeMode: 'contain',
  },
  details: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  size: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: Colors.gray[600],
    marginBottom: 4,
  },
  price: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.primary[600],
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
    borderRadius: 8,
    overflow: 'hidden',
  },
  quantityButton: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[900],
    paddingHorizontal: 8,
    minWidth: 24,
    textAlign: 'center',
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
});