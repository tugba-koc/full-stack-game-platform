import { Href, Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { ActivityIndicator, View } from 'react-native';
import { ONBOARDING_COMPLETE_KEY, UI_PAGES } from '@/components/screens/constants';

export default function RootHomeRedirect() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    const loadOnboardingState = async () => {
      const completed = await SecureStore.getItemAsync(ONBOARDING_COMPLETE_KEY);
      setHasCompletedOnboarding(completed === 'true');
      setIsLoading(false);
    };

    void loadOnboardingState();
  }, []);

  if (isLoading) {
    return (
      <View className='flex-1 items-center justify-center bg-white'>
        <ActivityIndicator size='large' color='#0f172a' />
      </View>
    );
  }

  return (
    <Redirect
      href={
        (hasCompletedOnboarding ? UI_PAGES.HOME_TABS : UI_PAGES.WELCOME) as Href
      }
    />
  );
}
