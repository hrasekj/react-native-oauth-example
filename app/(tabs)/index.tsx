import EditScreenInfo from '@/components/EditScreenInfo';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';

export default function TabOneScreen() {
  return (
    <View className="flex flex-1 items-center justify-center">
      <Text className="text-2xl font-bold">Tab One</Text>
      <View className="h-[1px] w-9/12 my-8 bg-muted-foreground" />
      <EditScreenInfo path="app/(tabs)/index.tsx" />
    </View>
  );
}
