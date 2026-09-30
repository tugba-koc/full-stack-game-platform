import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, Text, View } from 'react-native';
import InputField from '@/components/Form/InputField';
import PrimaryButton from '@/components/Buttons/PrimaryButton';
import sendFriendInvitation from '@/services/sendFriendInvitation';

export default function CommunityTab() {
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState('');

  const sendInvitation = async () => {
    setMessage('');
    setIsSending(true);

    try {
      await sendFriendInvitation(email.trim());
      setEmail('');
      setMessage('Invitation sent successfully.');
    } catch (error) {
      console.error('Friend invitation request failed:', error);
      setMessage(
        'The invitation could not be sent. Check that you are logged in and the server is running.',
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SafeAreaView className='flex-1 bg-[#f6efe5] px-6 pt-8'>
      <View className='gap-2'>
        <Text className='text-3xl font-black text-[#1f1b17]'>Community</Text>
        <Text className='text-base text-[#6c6259]'>
          Invite a friend to play with you.
        </Text>
      </View>
      <View className='mt-8 gap-4'>
        <InputField
          icon='mail-outline'
          label='Friend email'
          placeholder='friend@example.com'
          value={email}
          onChangeText={setEmail}
        />
        <PrimaryButton
          title={isSending ? 'Sending...' : 'Send invitation'}
          disabled={!email.trim() || isSending}
          onPress={sendInvitation}
        />
        {isSending && <ActivityIndicator color='#d7263d' />}
        {!!message && (
          <Text className='text-center text-[#6c6259]'>{message}</Text>
        )}
      </View>
    </SafeAreaView>
  );
}
