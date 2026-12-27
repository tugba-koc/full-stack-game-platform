import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '@/components/atoms/text/app-text';
import { heroSlides } from '@/components/constants';
import GamesRoundGuide from '@/components/organisms/games-round-guide';
import { AnimatedBackground, HeroSlide } from '@/components/partials';
import { homeStyles } from '@/components/partials/styles/home.styles';

const GamesTemplate = () => {
  const { t } = useTranslation();

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={homeStyles.safeArea}>
      <AnimatedBackground />
      <ScrollView
        contentContainerStyle={homeStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View className='px-6 pt-6'>
          <AppText variant='eyebrow'>{t('games.lobby.eyebrow')}</AppText>
          <AppText className='mt-2 text-4xl font-black leading-[44px] text-[#1f1b17]'>
            {t('games.lobby.title')}
          </AppText>
          <AppText className='mt-2 max-w-[320px] text-base leading-6 text-[#5b5149]'>
            {t('games.lobby.description')}
          </AppText>
        </View>
        <HeroSlide heroSlides={heroSlides} />
        <GamesRoundGuide />
      </ScrollView>
    </SafeAreaView>
  );
};

export default GamesTemplate;
