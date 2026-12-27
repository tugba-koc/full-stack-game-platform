import AppText from '@/components/atoms/text/app-text';
import AccountClosure from '@/components/molecules/account-closure';
import {
  useTranslation } from 'react-i18next';
import { ActivityIndicator,
  ScrollView,
  View
} from 'react-native';
import { UserProfile } from '@/services/get-user';

export default function ProfileSection({
  user,
  isLoading,
  error,
  isUnsubscribing,
  actionError,
  onUnsubscribe,
}: {
  user: UserProfile | null;
  isLoading: boolean;
  error: unknown;
  isUnsubscribing: boolean;
  actionError: boolean;
  onUnsubscribe: () => void;
}) {
  const { t } = useTranslation();

  if (isLoading) {
    return <ActivityIndicator className='mt-8' size='large' />;
  }

  if (error || !user) {
    return (
      <AppText className='mt-8 px-6 text-base text-[#d7263d]'>
        {t('account.profile.loadError')}
      </AppText>
    );
  }

  return (
    <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
      <View className='px-6 pb-10 pt-6'>
        <View className='rounded-xl border border-[#e8dfd2] bg-[#fffaf4] p-5'>
          <AppText className='text-2xl font-black text-[#1f1b17]'>
            {user.firstName} {user.lastName}
          </AppText>
          <View className='mt-5 gap-4'>
            <View>
              <AppText className='text-xs font-bold uppercase text-[#6c6259]'>
                {t('account.profile.emailLabel')}
              </AppText>
              <AppText className='mt-1 text-base text-[#1f1b17]'>{user.email}</AppText>
            </View>
          </View>
        </View>
        <AccountClosure
          isUnsubscribing={isUnsubscribing}
          hasError={actionError}
          onUnsubscribe={onUnsubscribe}
        />
      </View>
    </ScrollView>
  );
}
