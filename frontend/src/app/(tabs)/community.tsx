import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import axios from 'axios';
import InputField from '@/components/Form/InputField';
import PrimaryButton from '@/components/Buttons/PrimaryButton';
import sendFriendInvitation from '@/services/sendFriendInvitation';
import createCommunity from '@/services/createCommunity';
import getMyCommunities, {
  CommunitySummary,
} from '@/services/getMyCommunities';
import getReceivedCommunityInvitations, {
  ReceivedCommunityInvitation,
} from '@/services/getReceivedCommunityInvitations';
import joinCommunity from '@/services/joinCommunity';

export default function CommunityTab() {
  const [communityName, setCommunityName] = useState('');
  const [communities, setCommunities] = useState<CommunitySummary[]>([]);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(
    null,
  );
  const [isLoadingCommunities, setIsLoadingCommunities] = useState(true);
  const [isCreatingCommunity, setIsCreatingCommunity] = useState(false);
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState('');
  const [showReceivedInvitations, setShowReceivedInvitations] = useState(false);
  const [receivedInvitations, setReceivedInvitations] = useState<
    ReceivedCommunityInvitation[]
  >([]);
  const [isLoadingInvitations, setIsLoadingInvitations] = useState(false);
  const [joiningCommunityId, setJoiningCommunityId] = useState<string | null>(
    null,
  );
  const [invitationError, setInvitationError] = useState('');

  useEffect(() => {
    let isCurrent = true;
    getMyCommunities()
      .then((items) => {
        if (!isCurrent) return;
        setCommunities(items);
        setSelectedCommunityId(items[0]?.id ?? null);
      })
      .catch((error) => {
        console.error('Community list request failed:', error);
        if (isCurrent) setMessage('Could not load your communities.');
      })
      .finally(() => {
        if (isCurrent) setIsLoadingCommunities(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const handleCreateCommunity = async () => {
    setMessage('');
    setIsCreatingCommunity(true);
    try {
      const community = await createCommunity(communityName.trim());
      setCommunities((current) => [community, ...current]);
      setSelectedCommunityId(community.id);
      setCommunityName('');
      setMessage('Community created.');
    } catch (error) {
      console.error('Community creation failed:', error);
      setMessage('Could not create the community.');
    } finally {
      setIsCreatingCommunity(false);
    }
  };

  const sendInvitation = async () => {
    setMessage('');
    if (!selectedCommunityId) {
      setMessage('Create or select a community first.');
      return;
    }
    setIsSending(true);

    try {
      await sendFriendInvitation(selectedCommunityId, email.trim());
      setEmail('');
      setMessage('In-app invitation sent.');
    } catch (error) {
      console.error('Friend invitation request failed:', error);
      const status = axios.isAxiosError(error)
        ? error.response?.status
        : undefined;
      setMessage(
        status === 404
          ? 'No registered user was found for that email.'
          : status === 409
            ? 'That user is already a member or has a pending invitation.'
            : 'The invitation could not be saved. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  const toggleReceivedInvitations = async () => {
    if (showReceivedInvitations) {
      setShowReceivedInvitations(false);
      return;
    }

    setShowReceivedInvitations(true);
    setInvitationError('');
    setIsLoadingInvitations(true);
    try {
      setReceivedInvitations(await getReceivedCommunityInvitations());
    } catch (error) {
      console.error('Received community invitations request failed:', error);
      setInvitationError('Invitations could not be loaded. Please try again.');
    } finally {
      setIsLoadingInvitations(false);
    }
  };

  const acceptInvitation = async (invitation: ReceivedCommunityInvitation) => {
    setJoiningCommunityId(invitation.communityId);
    setInvitationError('');
    try {
      await joinCommunity(invitation.communityId);
      setReceivedInvitations((current) =>
        current.filter((item) => item.communityId !== invitation.communityId),
      );
    } catch (error) {
      console.error('Community join request failed:', error);
      setInvitationError('Could not join this community. Please try again.');
    } finally {
      setJoiningCommunityId(null);
    }
  };

  return (
    <SafeAreaView className='flex-1 bg-[#f6efe5] px-6 pt-8'>
      <ScrollView
        className='flex-1'
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        <View className='gap-2'>
          <Text className='text-3xl font-black text-[#1f1b17]'>Community</Text>
          <Text className='text-base text-[#6c6259]'>
            Create a community and invite registered players.
          </Text>
        </View>
        <View className='mt-8 gap-4'>
          <InputField
            label='New community'
            placeholder='Community name'
            value={communityName}
            onChangeText={setCommunityName}
          />
          <PrimaryButton
            title={isCreatingCommunity ? 'Creating...' : 'Create community'}
            disabled={!communityName.trim() || isCreatingCommunity}
            onPress={handleCreateCommunity}
          />
        </View>
        <View className='mt-6 gap-3'>
          <Text className='font-bold text-[#1f1b17]'>Select a community</Text>
          {isLoadingCommunities ? (
            <ActivityIndicator color='#d7263d' />
          ) : communities.length === 0 ? (
            <Text className='text-[#6c6259]'>
              Create a community to start inviting members.
            </Text>
          ) : (
            communities.map((community) => (
              <Pressable
                key={community.id}
                accessibilityRole='button'
                accessibilityState={{
                  selected: selectedCommunityId === community.id,
                }}
                onPress={() => setSelectedCommunityId(community.id)}
                className={`rounded-lg border p-3 ${selectedCommunityId === community.id ? 'border-red-500 bg-red-50' : 'border-[#d8cfc3] bg-white'}`}
              >
                <Text className='font-semibold text-[#1f1b17]'>
                  {community.communityName}
                </Text>
              </Pressable>
            ))
          )}
        </View>
        <View className='mt-8 gap-4'>
          <InputField
            icon='mail-outline'
            label='Registered user email'
            placeholder='friend@example.com'
            value={email}
            onChangeText={setEmail}
          />
          <PrimaryButton
            title={isSending ? 'Inviting...' : 'Invite to selected community'}
            disabled={!email.trim() || !selectedCommunityId || isSending}
            onPress={sendInvitation}
          />
          {isSending && <ActivityIndicator color='#d7263d' />}
          {!!message && (
            <Text className='text-center text-[#6c6259]'>{message}</Text>
          )}
        </View>
        <View className='mt-8 gap-3'>
          <PrimaryButton
            title={
              showReceivedInvitations
                ? 'Hide invitations'
                : 'View received invitations'
            }
            disabled={isLoadingInvitations}
            onPress={toggleReceivedInvitations}
          />
          {isLoadingInvitations && <ActivityIndicator color='#d7263d' />}
          {!!invitationError && (
            <Text className='text-center text-rose-700'>{invitationError}</Text>
          )}
          {showReceivedInvitations &&
            !isLoadingInvitations &&
            !invitationError && (
              <View className='gap-3'>
                {receivedInvitations.length === 0 ? (
                  <Text className='text-center text-[#6c6259]'>
                    No received invitations.
                  </Text>
                ) : (
                  receivedInvitations.map((invitation) => (
                    <View
                      key={invitation.communityId}
                      className='gap-3 rounded-lg border border-[#d8cfc3] bg-white p-4'
                    >
                      <View className='gap-1'>
                        <Text className='text-lg font-bold text-[#1f1b17]'>
                          {invitation.communityName}
                        </Text>
                        <Text className='text-sm text-[#6c6259]'>
                          Invited by {invitation.ownerEmail}
                        </Text>
                      </View>
                      <PrimaryButton
                        title={
                          joiningCommunityId === invitation.communityId
                            ? 'Joining...'
                            : 'Join community'
                        }
                        disabled={joiningCommunityId !== null}
                        onPress={() => acceptInvitation(invitation)}
                      />
                    </View>
                  ))
                )}
              </View>
            )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
