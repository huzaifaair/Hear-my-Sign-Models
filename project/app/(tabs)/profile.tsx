import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { logout } from '@/redux/slices/authSlice';
import { Colors } from '@/constants/Colors';
import { ChevronRight, CreditCard, FileText, LogOut, MapPin, Settings, ShoppingBag, User2 } from 'lucide-react-native';
import { exportOrdersToExcel } from '@/utils/excelExport';

export default function ProfileScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(state => state.auth);
  const { orders } = useAppSelector(state => state.orders);

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Log Out', 
          style: 'destructive',
          onPress: () => {
            dispatch(logout());
            router.replace('/auth/login');
          }
        }
      ]
    );
  };

  const handleExportOrders = async () => {
    try {
      await exportOrdersToExcel(orders);
      Alert.alert('Success', 'Orders exported successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to export orders');
    }
  };

  const profileMenuItems = [
    {
      id: 'orders',
      title: 'My Orders',
      icon: <ShoppingBag size={20} color={Colors.gray[700]} />,
      onPress: () => {/* Navigate to orders */},
    },
    {
      id: 'addresses',
      title: 'Shipping Addresses',
      icon: <MapPin size={20} color={Colors.gray[700]} />,
      onPress: () => {/* Navigate to addresses */},
    },
    {
      id: 'payment',
      title: 'Payment Methods',
      icon: <CreditCard size={20} color={Colors.gray[700]} />,
      onPress: () => {/* Navigate to payment methods */},
    },
    {
      id: 'export',
      title: 'Export Orders History',
      icon: <FileText size={20} color={Colors.gray[700]} />,
      onPress: handleExportOrders,
    },
    {
      id: 'settings',
      title: 'Account Settings',
      icon: <Settings size={20} color={Colors.gray[700]} />,
      onPress: () => {/* Navigate to settings */},
    },
    {
      id: 'logout',
      title: 'Log Out',
      icon: <LogOut size={20} color={Colors.error[600]} />,
      onPress: handleLogout,
      danger: true,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.profileImageContainer}>
            <User2 size={40} color={Colors.white} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
          </View>
        </View>

        <View style={styles.menuContainer}>
          {profileMenuItems.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={styles.menuItemLeft}>
                {item.icon}
                <Text style={[
                  styles.menuItemText,
                  item.danger && styles.dangerText
                ]}>
                  {item.title}
                </Text>
              </View>
              <ChevronRight size={20} color={Colors.gray[400]} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: Colors.gray[900],
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  profileCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: Colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  profileImageContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary[600],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  userEmail: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.gray[600],
  },
  menuContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: Colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: Colors.gray[800],
    marginLeft: 12,
  },
  dangerText: {
    color: Colors.error[600],
  },
});