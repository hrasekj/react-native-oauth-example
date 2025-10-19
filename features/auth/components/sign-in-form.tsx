import * as WebBrowser from 'expo-web-browser';
import { useEffect, useId, useRef, useState } from 'react';
import { Pressable, type TextInput, View } from 'react-native';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Text } from '@/components/ui/text';
import { useAppContext } from '@/hooks/useAppContext';
import { AuthProvider, type AuthStrategy } from '../domain/auth';
import type { IUser } from '../domain/user';
import { useGithubAuth } from '../hooks/useGithubAuth';
import { SocialConnections } from './social-connections';

WebBrowser.maybeCompleteAuthSession();

export function SignInForm() {
  const config = useAppContext();
  const [_, setUser] = useState<IUser | null>(null);
  const { promptAuthAsync: githubAuthAsync } = useGithubAuth(config, setUser);

  const passwordInputRef = useRef<TextInput>(null);

  const emailId = useId();
  const passwordId = useId();

  useEffect(() => {
    WebBrowser.warmUpAsync();
    // setAuthError(null);

    return () => {
      WebBrowser.coolDownAsync();
    };
  }, []);

  function handleSocialLogin({ type }: AuthStrategy) {
    const strategies: Record<AuthProvider, () => Promise<void>> = {
      [AuthProvider.Github]: githubAuthAsync,
    };

    strategies[type]();
  }

  function onEmailSubmitEditing() {
    passwordInputRef.current?.focus();
  }

  function onFormSubmit() {
    // TODO: Submit form and navigate to protected screen if successful
  }

  return (
    <View className="gap-6">
      <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
        <CardHeader>
          <CardTitle className="text-center text-xl sm:text-left">Sign in to your app</CardTitle>
          <CardDescription className="text-center sm:text-left">
            Welcome back! Please sign in to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <View className="gap-1.5">
              <Label htmlFor={emailId}>Email</Label>
              <Input
                id={emailId}
                placeholder="m@example.com"
                keyboardType="email-address"
                autoComplete="email"
                autoCapitalize="none"
                onSubmitEditing={onEmailSubmitEditing}
                returnKeyType="next"
                submitBehavior="submit"
              />
            </View>
            <View className="gap-1.5">
              <View className="flex-row items-center">
                <Label htmlFor={passwordId}>Password</Label>
                <Button
                  variant="link"
                  size="sm"
                  className="web:h-fit ml-auto h-4 px-1 py-0 sm:h-4"
                  onPress={() => {
                    // TODO: Navigate to forgot password screen
                  }}
                >
                  <Text className="font-normal leading-4">Forgot your password?</Text>
                </Button>
              </View>
              <Input
                ref={passwordInputRef}
                id={passwordId}
                secureTextEntry
                returnKeyType="send"
                onSubmitEditing={onFormSubmit}
              />
            </View>
            <Button className="w-full" onPress={onFormSubmit}>
              <Text>Continue</Text>
            </Button>
          </View>
          <View className="flex flex-1 items-center">
            <Text className="text-center text-sm">
              Don&apos;t have an account?{' '}
              <Pressable
                onPress={() => {
                  // TODO: Navigate to sign up screen
                }}
              >
                <Text className="text-sm underline underline-offset-4">Sign up</Text>
              </Pressable>
            </Text>
          </View>
          <View className="flex-row items-center">
            <Separator className="flex-1" />
            <Text className="text-muted-foreground px-4 text-sm">or</Text>
            <Separator className="flex-1" />
          </View>
          <SocialConnections onPress={handleSocialLogin} />
        </CardContent>
      </Card>
    </View>
  );
}
