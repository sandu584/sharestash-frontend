import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { ActivityIndicator, View } from 'react-native';
import api from '../utils/api';

export default function RootLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState<string | null>(null);
  const segments = useSegments();
  const router = useRouter();

  // Handle global 401 errors
  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response && error.response.status === 401) {
          await SecureStore.deleteItemAsync('userToken');
          setUserToken(null);
          router.replace('/login');
        }
        return Promise.reject(error);
      }
    );
    return () => api.interceptors.response.eject(interceptor);
  }, []);

  useEffect(() => {
    const checkToken = async () => {
      const token = await SecureStore.getItemAsync('userToken');
      setUserToken(token);
      setIsLoading(false);
    };
    checkToken();
  }, []);

  // useEffect(() => {
  //   if (isLoading) return;
  //   const inAuthGroup = segments[0] === 'login' || segments[0] === 'signup';

  //   if (!userToken && !inAuthGroup) {
  //     router.replace('/login');
  //   } else if (userToken && inAuthGroup) {
  //     router.replace('/home');
  //   }
  // }, [userToken, isLoading, segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
      <Stack.Screen name="home" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="password/[id]" />
      <Stack.Screen name="passwords" options={{ headerShown: true, title: 'My Passwords' }} />
      <Stack.Screen name="add-password" options={{ headerShown: true, title: 'Add New', presentation: 'modal' }} />
    </Stack>
  );
}