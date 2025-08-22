import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';
import { Check, CreditCard } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';

interface PaymentMethodSelectorProps {
  selectedMethod: string;
  setSelectedMethod: (method: string) => void;
}

export default function PaymentMethodSelector({ selectedMethod, setSelectedMethod }: PaymentMethodSelectorProps) {
  const paymentMethods = [
    {
      id: 'creditCard',
      title: 'Credit / Debit Card',
      description: 'Pay with Visa, Mastercard, or other cards',
      icon: <CreditCard size={24} color={Colors.primary[600]} />,
    },
    {
      id: 'paypal',
      title: 'PayPal',
      description: 'Fast, secure payments with PayPal',
      iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png',
    },
    {
      id: 'applePay',
      title: 'Apple Pay',
      description: 'Quick checkout with Apple Pay',
      iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Apple_Pay_logo.svg/1200px-Apple_Pay_logo.svg.png',
    },
  ];

  return (
    <View>
      <Text style={styles.sectionTitle}>Payment Method</Text>
      
      {paymentMethods.map((method) => (
        <TouchableOpacity
          key={method.id}
          style={[
            styles.methodCard,
            selectedMethod === method.id && styles.selectedMethodCard,
          ]}
          onPress={() => setSelectedMethod(method.id)}
        >
          <View style={styles.methodContent}>
            <View style={styles.methodIcon}>
              {method.icon || (
                <Image
                  source={{ uri: method.iconUrl }}
                  style={styles.methodIconImage}
                  resizeMode="contain"
                />
              )}
            </View>
            <View style={styles.methodInfo}>
              <Text style={styles.methodTitle}>{method.title}</Text>
              <Text style={styles.methodDescription}>{method.description}</Text>
            </View>
          </View>
          {selectedMethod === method.id && (
            <View style={styles.checkCircle}>
              <Check size={16} color={Colors.white} />
            </View>
          )}
        </TouchableOpacity>
      ))}

      <Text style={styles.secureNotice}>
        All transactions are secure and encrypted.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: Colors.gray[900],
    marginBottom: 24,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    backgroundColor: Colors.white,
  },
  selectedMethodCard: {
    borderColor: Colors.primary[600],
    backgroundColor: Colors.primary[50],
  },
  methodContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  methodIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  methodIconImage: {
    width: 40,
    height: 24,
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  methodDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.gray[600],
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary[600],
    justifyContent: 'center',
    alignItems: 'center',
  },
  secureNotice: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.gray[600],
    textAlign: 'center',
    marginTop: 16,
  },
});