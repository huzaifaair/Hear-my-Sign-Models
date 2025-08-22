import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';
import { Colors } from '@/constants/Colors';
import { CreditCard, MapPin } from 'lucide-react-native';

interface CheckoutSummaryProps {
  items: CartItem[];
  address: {
    fullName: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone: string;
  };
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
}

export default function CheckoutSummary({
  items,
  address,
  paymentMethod,
  subtotal,
  shippingFee,
  tax,
  total,
}: CheckoutSummaryProps) {
  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case 'creditCard':
        return 'Credit / Debit Card';
      case 'paypal':
        return 'PayPal';
      case 'applePay':
        return 'Apple Pay';
      default:
        return 'Unknown Payment Method';
    }
  };

  const formatAddress = () => {
    const parts = [
      address.addressLine1,
      address.addressLine2,
      `${address.city}, ${address.state} ${address.postalCode}`,
      address.country,
    ].filter(Boolean);
    
    return parts.join(', ');
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Order Summary</Text>
      
      <View style={styles.itemsContainer}>
        {items.map((item) => (
          <View key={`${item.id}-${item.selectedSize || 'default'}`} style={styles.itemRow}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
              <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
              {item.selectedSize && (
                <Text style={styles.itemSize}>Size: {item.selectedSize}</Text>
              )}
              <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
            </View>
            <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MapPin size={16} color={Colors.primary[600]} />
          <Text style={styles.sectionHeaderText}>Shipping Address</Text>
        </View>
        <View style={styles.addressContainer}>
          <Text style={styles.addressName}>{address.fullName}</Text>
          <Text style={styles.addressDetails}>{formatAddress()}</Text>
          <Text style={styles.addressPhone}>{address.phone}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <CreditCard size={16} color={Colors.primary[600]} />
          <Text style={styles.sectionHeaderText}>Payment Method</Text>
        </View>
        <Text style={styles.paymentMethod}>{getPaymentMethodName(paymentMethod)}</Text>
      </View>

      <View style={styles.totalSection}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <Text style={styles.totalValue}>${subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Shipping</Text>
          <Text style={styles.totalValue}>${shippingFee.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Tax (8%)</Text>
          <Text style={styles.totalValue}>${tax.toFixed(2)}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.totalRow}>
          <Text style={styles.grandTotalLabel}>Total</Text>
          <Text style={styles.grandTotalValue}>${total.toFixed(2)}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: Colors.gray[900],
    marginBottom: 24,
  },
  itemsContainer: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: Colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 4,
    backgroundColor: Colors.gray[50],
    marginRight: 12,
    resizeMode: 'contain',
  },
  itemDetails: {
    flex: 1,
  },
  itemTitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[900],
  },
  itemSize: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: Colors.gray[600],
  },
  itemQuantity: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    color: Colors.gray[600],
  },
  itemPrice: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: Colors.primary[600],
  },
  section: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: Colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionHeaderText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.gray[900],
    marginLeft: 8,
  },
  addressContainer: {
    paddingLeft: 24,
  },
  addressName: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  addressDetails: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.gray[700],
    marginBottom: 4,
  },
  addressPhone: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.gray[700],
  },
  paymentMethod: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[900],
    paddingLeft: 24,
  },
  totalSection: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: Colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  totalLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.gray[700],
  },
  totalValue: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[900],
  },
  divider: {
    height: 1,
    backgroundColor: Colors.gray[200],
    marginVertical: 8,
  },
  grandTotalLabel: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.gray[900],
  },
  grandTotalValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    color: Colors.primary[600],
  },
});