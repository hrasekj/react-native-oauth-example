import { useColorScheme } from 'nativewind';
import { Image, Platform, View } from 'react-native';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AuthProvider, type AuthStrategy } from '../domain/auth';

type Props = {
  onPress: (type: AuthStrategy) => void;
};

const SOCIAL_CONNECTION_STRATEGIES = [
  // {
  //   type: AuthProvider.Apple,
  //   source: { uri: 'https://img.clerk.com/static/apple.png?width=160' },
  //   useTint: true,
  // },
  // {
  //   type: AuthProvider.Google,
  //   source: { uri: 'https://img.clerk.com/static/google.png?width=160' },
  //   useTint: false,
  // },
  {
    type: AuthProvider.Github,
    source: { uri: 'https://img.clerk.com/static/github.png?width=160' },
    useTint: true,
  },
];

export function SocialConnections({ onPress }: Props) {
  const { colorScheme } = useColorScheme();

  return (
    <View className="gap-2 sm:flex-row sm:gap-3">
      {SOCIAL_CONNECTION_STRATEGIES.map((strategy) => {
        return (
          <Button
            key={strategy.type}
            variant="outline"
            size="sm"
            className="sm:flex-1"
            onPress={() => onPress(strategy)}
          >
            <Image
              className={cn('size-4', strategy.useTint && Platform.select({ web: 'dark:invert' }))}
              tintColor={Platform.select({
                native: strategy.useTint ? (colorScheme === 'dark' ? 'white' : 'black') : undefined,
              })}
              source={strategy.source}
            />
          </Button>
        );
      })}
    </View>
  );
}
