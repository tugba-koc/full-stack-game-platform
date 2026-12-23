import React from 'react';
import { Href, useRouter } from 'expo-router';
import { ONBOARDING_COMPLETE_KEY, UI_PAGES } from './constants';

import * as SecureStore from 'expo-secure-store';
import WelcomeCarousel from '../organisms/welcome-carousel';

const WelcomeScreen = () => {
  const router = useRouter();

  const completeOnboarding = async () => {
    await SecureStore.setItemAsync(ONBOARDING_COMPLETE_KEY, 'true');
    router.replace(UI_PAGES.HOME_TABS as Href);
  };

  return (
    <WelcomeCarousel
      onComplete={completeOnboarding}
    />
  );
};

export default WelcomeScreen;
