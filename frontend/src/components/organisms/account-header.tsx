import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '@/components/atoms/buttons/app-button';
import AppText from '@/components/atoms/text/app-text';
import Logo from '@/components/partials/logo-item';
import { clearSession } from '@/helper';

type AccountHeaderProps = {
  firstName?: string;
  showLogout: boolean;
};

export default function AccountHeader({ firstName, showLogout }: AccountHeaderProps) {
  const { t } = useTranslation();

  return (
    <SafeAreaView edges={['top']} className='bg-[#f6efe5]'>
      <View className='flex-row items-center gap-3 px-6 py-3'>
        <Logo size='compact' />
        <AppText className='flex-1 text-lg font-bold text-[#1f1b17]' numberOfLines={1}>
          {firstName ? t('accountHeader.welcome', { name: firstName }) : t('accountHeader.welcomeGuest')}
        </AppText>
        {showLogout && (
          <AppButton
            title={t('accountHeader.logout')}
            accessibilityRole='button'
            onPress={() => void clearSession()}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
