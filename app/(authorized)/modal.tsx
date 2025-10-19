import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';

export default function ModalScreen() {
  return (
    <View className="flex flex-1 items-center justify-center">
      <Text className="text-2xl font-bold">Modal</Text>
      <View className="w-full h-px bg-gray-300 dark:bg-gray-700" />
      <EditScreenInfo path="app/modal.tsx" />

      {/* Use a light status bar on iOS to account for the black space above the modal */}
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}
