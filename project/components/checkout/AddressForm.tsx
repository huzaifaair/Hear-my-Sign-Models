import React from 'react';
import { StyleSheet, View, Text, TextInput, ScrollView } from 'react-native';
import { Colors } from '@/constants/Colors';

interface AddressFormProps {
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
  setAddress: (address: any) => void;
}

export default function AddressForm({ address, setAddress }: AddressFormProps) {
  const handleChange = (field: string, value: string) => {
    setAddress({ ...address, [field]: value });
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Text style={styles.sectionTitle}>Shipping Information</Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Full Name*</Text>
        <TextInput
          style={styles.input}
          value={address.fullName}
          onChangeText={(text) => handleChange('fullName', text)}
          placeholder="Enter your full name"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Address Line 1*</Text>
        <TextInput
          style={styles.input}
          value={address.addressLine1}
          onChangeText={(text) => handleChange('addressLine1', text)}
          placeholder="Street address, P.O. box"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Address Line 2 (Optional)</Text>
        <TextInput
          style={styles.input}
          value={address.addressLine2}
          onChangeText={(text) => handleChange('addressLine2', text)}
          placeholder="Apartment, suite, unit, building, floor, etc."
        />
      </View>

      <View style={styles.row}>
        <View style={[styles.formGroup, styles.rowItem]}>
          <Text style={styles.label}>City*</Text>
          <TextInput
            style={styles.input}
            value={address.city}
            onChangeText={(text) => handleChange('city', text)}
            placeholder="City"
          />
        </View>
        <View style={[styles.formGroup, styles.rowItem]}>
          <Text style={styles.label}>State/Province*</Text>
          <TextInput
            style={styles.input}
            value={address.state}
            onChangeText={(text) => handleChange('state', text)}
            placeholder="State/Province"
          />
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.formGroup, styles.rowItem]}>
          <Text style={styles.label}>Postal Code*</Text>
          <TextInput
            style={styles.input}
            value={address.postalCode}
            onChangeText={(text) => handleChange('postalCode', text)}
            placeholder="ZIP/Postal code"
            keyboardType="number-pad"
          />
        </View>
        <View style={[styles.formGroup, styles.rowItem]}>
          <Text style={styles.label}>Country*</Text>
          <TextInput
            style={styles.input}
            value={address.country}
            onChangeText={(text) => handleChange('country', text)}
            placeholder="Country"
          />
        </View>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Phone Number*</Text>
        <TextInput
          style={styles.input}
          value={address.phone}
          onChangeText={(text) => handleChange('phone', text)}
          placeholder="Enter your phone number"
          keyboardType="phone-pad"
        />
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
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.gray[700],
    marginBottom: 8,
  },
  input: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: Colors.gray[900],
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rowItem: {
    flex: 1,
    marginRight: 8,
  },
});