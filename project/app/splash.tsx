import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import { useAppSelector } from '@/redux/hooks';

export default function SplashScreen() {
  const router = useRouter();
  const { isLoggedIn } = useAppSelector(state => state.auth);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Navigate to the main app or auth screen based on login status
      router.replace(isLoggedIn ? '/(tabs)' : '/auth/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [isLoggedIn, router]);

  return (
    <View style={styles.container}>
      <LottieView
        source={require('@/assets/animations/shopping-cart.json')}
        autoPlay
        loop={false}
        style={styles.animation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4361EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: 200,
    height: 200,
  },
});