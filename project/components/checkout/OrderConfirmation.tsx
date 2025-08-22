import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Colors } from '@/constants/Colors';
import LottieView from 'lottie-react-native';

interface OrderConfirmationProps {
  orderId: string | null;
  total: number;
}

export default function OrderConfirmation({ orderId, total }: OrderConfirmationProps) {
  return (
    <View style={styles.container}>
      <LottieView
        source={require('@/assets/animations/order-success.json')}
        autoPlay
        loop={false}
        style={styles.animation}
      />
      
      <Text style={styles.title}>Order Placed Successfully!</Text>
      <Text style={styles.message}>
        Thank you for your purchase. Your order has been placed successfully.
      </Text>

      <View style={styles.orderDetails}>
        <View style={styles.orderRow}>
          <Text style={styles.orderLabel}>Order ID:</Text>
          <Text style={styles.orderValue}>{orderId || 'ORD-12345'}</Text>
        </View>
        <View style={styles.orderRow}>
          <Text style={styles.orderLabel}>Amount Paid:</Text>
          <Text style={styles.orderValue}>${total.toFixed(2)}</Text>
        </View>
        <View style={styles.orderRow}>
          <Text style={styles.orderLabel}>Estimated Delivery:</Text>
          <Text style={styles.orderValue}>5-7 Business Days</Text>
        </View>
      </View>

      <Text style={styles.emailNote}>
        A confirmation email with order details has been sent to your email address.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  animation: {
    width: 200,
    height: 200,
    marginBottom: 24,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: Colors.primary[700],
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: Colors.gray[700],
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 24,
  },
  orderDetails: {
    backgroundColor: Colors.gray[50],
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 24,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  orderLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[700],
  },
  orderValue: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: Colors.gray[900],
  },
  emailNote: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.gray[600],
    textAlign: 'center',
  },
});