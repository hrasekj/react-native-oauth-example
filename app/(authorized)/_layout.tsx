import { Stack, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useAppContext } from '@/hooks/useAppContext';

export default function AuthorizedLayout() {
  const router = useRouter();
  const { userLoaded, user } = useAppContext();

  useEffect(() => {
    if (userLoaded && !user) {
      router.push('/sign-in');
    }
  }, [router, userLoaded, user]);

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
