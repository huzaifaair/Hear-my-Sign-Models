import { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { ArrowLeft, Check, CreditCard } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import AddressForm from '@/components/checkout/AddressForm';
import PaymentMethodSelector from '@/components/checkout/PaymentMethodSelector';
import { placeOrder } from '@/redux/slices/orderSlice';
import { clearCart } from '@/redux/slices/cartSlice';
import CheckoutSummary from '@/components/checkout/CheckoutSummary';
import OrderConfirmation from '@/components/checkout/OrderConfirmation';

type CheckoutStep = 'address' | 'payment' | 'summary' | 'confirmation';

export default function CheckoutScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(state => state.cart);
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('address');
  const [address, setAddress] = useState({
    fullName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [orderId, setOrderId] = useState<string | null>(null);

  // Calculate cart totals
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = 10.00;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shippingFee + tax;

  const handleNext = () => {
    if (currentStep === 'address') {
      // Validate address fields
      const requiredFields = ['fullName', 'addressLine1', 'city', 'state', 'postalCode', 'country', 'phone'];
      const missingFields = requiredFields.filter(field => !address[field as keyof typeof address]);
      
      if (missingFields.length > 0) {
        Alert.alert('Missing Information', 'Please fill in all required fields');
        return;
      }
      
      setCurrentStep('payment');
    } else if (currentStep === 'payment') {
      setCurrentStep('summary');
    } else if (currentStep === 'summary') {
      handlePlaceOrder();
    }
  };

  const handleBack = () => {
    if (currentStep === 'payment') {
      setCurrentStep('address');
    } else if (currentStep === 'summary') {
      setCurrentStep('payment');
    } else if (currentStep === 'confirmation') {
      // Should not go back from confirmation, but just in case
      router.back();
    } else {
      router.back();
    }
  };

  const handlePlaceOrder = async () => {
    try {
      // Create order object
      const order = {
        items,
        address,
        paymentMethod,
        subtotal,
        shippingFee,
        tax,
        total,
        date: new Date().toISOString(),
      };

      // Place order
      const id = await dispatch(placeOrder(order)).unwrap();
      setOrderId(id);
      
      // Clear cart
      dispatch(clearCart());
      
      // Show confirmation
      setCurrentStep('confirmation');
    } catch (error) {
      Alert.alert('Error', 'Failed to place order. Please try again.');
    }
  };

  const renderStepIndicator = () => {
    const steps = [
      { id: 'address', label: 'Address' },
      { id: 'payment', label: 'Payment' },
      { id: 'summary', label: 'Summary' },
    ];

    return (
      <View style={styles.stepIndicator}>
        {steps.map((step, index) => (
          <View key={step.id} style={styles.stepRow}>
            <View style={[
              styles.stepCircle,
              (currentStep === step.id || 
                steps.indexOf({ id: currentStep } as any) > index) && 
                styles.activeStepCircle
            ]}>
              {steps.indexOf({ id: currentStep } as any) > index ? (
                <Check size={16} color={Colors.white} />
              ) : (
                <Text style={[
                  styles.stepNumber,
                  (currentStep === step.id) && styles.activeStepNumber
                ]}>
                  {index + 1}
                </Text>
              )}
            </View>
            <Text style={[
              styles.stepLabel,
              (currentStep === step.id) && styles.activeStepLabel
            ]}>
              {step.label}
            </Text>
            {index < steps.length - 1 && (
              <View style={[
                styles.stepLine,
                steps.indexOf({ id: currentStep } as any) > index && styles.activeStepLine
              ]} />
            )}
          </View>
        ))}
      </View>
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'address':
        return <AddressForm address={address} setAddress={setAddress} />;
      case 'payment':
        return <PaymentMethodSelector selectedMethod={paymentMethod} setSelectedMethod={setPaymentMethod} />;
      case 'summary':
        return <CheckoutSummary items={items} address={address} paymentMethod={paymentMethod} subtotal={subtotal} shippingFee={shippingFee} tax={tax} total={total} />;
      case 'confirmation':
        return <OrderConfirmation orderId={orderId} total={total} />;
      default:
        return null;
    }
  };

  const renderFooter = () => {
    if (currentStep === 'confirmation') {
      return (
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.buttonText}>Continue Shopping</Text>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity 
        style={styles.button} 
        onPress={handleNext}
      >
        <Text style={styles.buttonText}>
          {currentStep === 'summary' ? 'Place Order' : 'Continue'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        {currentStep !== 'confirmation' && (
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <ArrowLeft size={24} color={Colors.gray[800]} />
          </TouchableOpacity>
        )}
        <Text style={styles.title}>
          {currentStep === 'confirmation' ? 'Order Confirmation' : 'Checkout'}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {currentStep !== 'confirmation' && renderStepIndicator()}

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderStepContent()}
      </ScrollView>

      <View style={styles.footer}>
        {renderFooter()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
  },
  title: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: Colors.gray[900],
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[200],
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
    borderWidth: 1,
    borderColor: Colors.gray[300],
  },
  activeStepCircle: {
    backgroundColor: Colors.primary[600],
    borderColor: Colors.primary[600],
  },
  stepNumber: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: Colors.gray[700],
  },
  activeStepNumber: {
    color: Colors.white,
  },
  stepLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: Colors.gray[600],
    marginLeft: 4,
  },
  activeStepLabel: {
    color: Colors.primary[600],
    fontFamily: 'Inter-SemiBold',
  },
  stepLine: {
    height: 1,
    backgroundColor: Colors.gray[300],
    flex: 1,
    marginHorizontal: 8,
  },
  activeStepLine: {
    backgroundColor: Colors.primary[600],
  },
  content: {
    flex: 1,
    padding: 24,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },
  button: {
    backgroundColor: Colors.primary[600],
    borderRadius: 8,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: Colors.white,
  },
});