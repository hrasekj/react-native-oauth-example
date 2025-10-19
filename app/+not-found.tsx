import { Link, Stack } from 'expo-router';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';

function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View className="flex flex-1 items-center justify-center p-3">
        <Text className="text-2xl font-bold">This screen doesn't exist.</Text>

        <Link href="/" className="mt-2 py-2">
          <Text className="text-blue-500 underline">Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}

export default NotFoundScreen;
