import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import AppText from '@/components/atoms/text/app-text';
import { TIME_LIMIT } from '@/components/constants';
import { cn } from '@/helper/cn';
import { colorTokens, radiusTokens, spacingTokens } from '@/theme/tokens';

const ICON_SIZE = 22;

const steps = [
  {
    id: 'pick',
    icon: 'hand-left-outline',
    titleKey: 'games.lobby.steps.pick.title',
    descriptionKey: 'games.lobby.steps.pick.description',
  },
  {
    id: 'timer',
    icon: 'timer-outline',
    titleKey: 'games.lobby.steps.timer.title',
    descriptionKey: 'games.lobby.steps.timer.description',
  },
  {
    id: 'result',
    icon: 'checkmark-circle-outline',
    titleKey: 'games.lobby.steps.result.title',
    descriptionKey: 'games.lobby.steps.result.description',
  },
] as const;

const GamesRoundGuide = () => {
  const { t } = useTranslation();

  return (
    <View className={spacingTokens.section}>
      <AppText variant='eyebrow'>{t('games.lobby.guideEyebrow')}</AppText>
      <AppText className='mt-2' variant='heading'>
        {t('games.lobby.guideTitle')}
      </AppText>
      <AppText className='mt-2' variant='body'>
        {t('games.lobby.guideDescription')}
      </AppText>

      <View className={cn('mt-4 bg-white', radiusTokens.card, spacingTokens.card, spacingTokens.stack)}>
        {steps.map((step) => (
          <View key={step.id} className='flex-row items-start gap-4'>
            <View
              className='h-11 w-11 items-center justify-center rounded-2xl bg-[#f6efe5]'
              accessible={false}
              importantForAccessibility='no'
            >
              <Ionicons name={step.icon} size={ICON_SIZE} color={colorTokens.accent} />
            </View>
            <View className='flex-1'>
              <AppText className='text-base font-bold text-[#1f1b17]'>{t(step.titleKey)}</AppText>
              <AppText className='mt-1 leading-5' variant='body'>
                {t(step.descriptionKey, { seconds: TIME_LIMIT })}
              </AppText>
            </View>
          </View>
        ))}
      </View>

      <View className='mt-4 flex-row items-start gap-3 rounded-[24px] border border-[#e8dfd2] bg-white/70 p-5'>
        <Ionicons
          name='shield-checkmark-outline'
          size={ICON_SIZE}
          color={colorTokens.mutedInk}
          accessible={false}
          importantForAccessibility='no'
        />
        <View className='flex-1'>
          <AppText className='font-bold text-[#1f1b17]'>{t('games.lobby.reminderTitle')}</AppText>
          <AppText className='mt-1 leading-5' variant='body'>
            {t('games.lobby.reminderDescription')}
          </AppText>
        </View>
      </View>
    </View>
  );
};

export default GamesRoundGuide;
