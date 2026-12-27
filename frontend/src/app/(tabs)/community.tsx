import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import AppText from '@/components/atoms/text/app-text';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  SafeAreaView } from 'react-native-safe-area-context';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  View
} from 'react-native';
import axios from 'axios';
import InputField from '@/components/molecules/input-field';
import PrimaryButton from '@/components/atoms/buttons/primary-button';
import sendFriendInvitation from '@/services/send-friend-invitation';
import createCommunity from '@/services/create-community';
import getMyCommunities, {
  CommunitySummary,
} from '@/services/get-my-communities';
import getReceivedCommunityInvitations, {
  ReceivedCommunityInvitation,
} from '@/services/get-received-community-invitations';
import getCommunityMembers, {
  CommunityMember,
} from '@/services/get-community-members';
import joinCommunity from '@/services/join-community';

export default function CommunityTab() {
  const { t } = useTranslation();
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
  const [messageIsError, setMessageIsError] = useState(false);
  const [communityTab, setCommunityTab] = useState<
    'create' | 'received' | 'members'
  >('create');
  const [receivedInvitations, setReceivedInvitations] = useState<
    ReceivedCommunityInvitation[]
  >([]);
  const [isLoadingInvitations, setIsLoadingInvitations] = useState(false);
  const [joiningCommunityId, setJoiningCommunityId] = useState<string | null>(
    null,
  );
  const [invitationError, setInvitationError] = useState('');
  const [members, setMembers] = useState<CommunityMember[]>([]);
  const [isLoadingMembers, setIsLoadingMembers] = useState(false);
  const [membersError, setMembersError] = useState('');
  const membersByCommunity = new Map<
    string,
    { name: string; members: CommunityMember[] }
  >();

  for (const member of members) {
    let community = membersByCommunity.get(member.communityId);
    if (!community) {
      community = { name: member.communityName, members: [] };
      membersByCommunity.set(member.communityId, community);
    }
    community.members.push(member);
  }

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
    setMessageIsError(false);
    setIsCreatingCommunity(true);
    try {
      const community = await createCommunity(communityName.trim());
      setCommunities((current) => [community, ...current]);
      setSelectedCommunityId(community.id);
      setCommunityName('');
      setMessage('Community created.');
    } catch (error) {
      console.error('Community creation failed:', error);
      setMessageIsError(true);
      setMessage('Could not create the community.');
    } finally {
      setIsCreatingCommunity(false);
    }
  };

  const sendInvitation = async () => {
    setMessage('');
    setMessageIsError(false);
    if (!selectedCommunityId) {
      setMessageIsError(true);
      setMessage('Create or select a community first.');
      return;
    }
    setIsSending(true);

    const invitedEmail = email.trim();
    try {
      await sendFriendInvitation(selectedCommunityId, invitedEmail);
      setEmail('');
      setMessage(
        `Invitation sent to ${invitedEmail}. They can accept it in the Received tab.`,
      );
    } catch (error) {
      console.error('Friend invitation request failed:', error);
      setMessageIsError(true);
      const status = axios.isAxiosError(error)
        ? error.response?.status
        : undefined;
      const errorMessage = axios.isAxiosError<{ errorMessage?: string }>(error)
        ? error.response?.data?.errorMessage
        : undefined;
      setMessage(
        errorMessage ??
          (status === 404
            ? 'No registered user was found for that email.'
            : status === 409
              ? 'That user is already a member or has a pending invitation.'
              : 'The invitation could not be saved. Please try again.'),
      );
    } finally {
      setIsSending(false);
    }
  };

  const openReceivedInvitations = async () => {
    setCommunityTab('received');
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

  const openMembers = async () => {
    setCommunityTab('members');
    setMembersError('');
    setIsLoadingMembers(true);
    try {
      setMembers(await getCommunityMembers());
    } catch (error) {
      console.error('Community members request failed:', error);
      setMembersError('Members could not be loaded. Please try again.');
    } finally {
      setIsLoadingMembers(false);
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
      await openMembers();
    } catch (error) {
      console.error('Community join request failed:', error);
      const errorMessage = axios.isAxiosError<{ errorMessage?: string }>(error)
        ? error.response?.data?.errorMessage
        : undefined;
      setInvitationError(
        errorMessage ?? 'Could not join this community. Please try again.',
      );
    } finally {
      setJoiningCommunityId(null);
    }
  };

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} className='flex-1 bg-[#f6efe5] px-6 pt-8'>
      <ScrollView
        className='flex-1'
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        <View className='gap-2'>
          <AppText variant='eyebrow'>{t('community.eyebrow')}</AppText>
          <AppText className='text-3xl font-black text-[#1f1b17]'>Community</AppText>
          <AppText className='text-base text-[#6c6259]'>
            {communityTab === 'create'
              ? 'Create a community and invite registered players.'
              : communityTab === 'received'
                ? 'Review invitations sent to you.'
                : 'People who have joined your communities.'}
          </AppText>
        </View>
        <View
          className='mt-5 flex-row border-b border-[#e8dfd2]'
          accessibilityRole='tablist'
        >
          <Pressable
            accessibilityRole='tab'
            accessibilityState={{ selected: communityTab === 'create' }}
            className={`flex-1 items-center border-b-2 py-3 ${communityTab === 'create' ? 'border-[#d97706]' : 'border-transparent'}`}
            onPress={() => setCommunityTab('create')}
          >
            <AppText
              className={`text-base font-bold ${communityTab === 'create' ? 'text-[#1f1b17]' : 'text-[#8a8076]'}`}
            >
              Create
            </AppText>
          </Pressable>
          <Pressable
            accessibilityRole='tab'
            accessibilityState={{ selected: communityTab === 'received' }}
            className={`flex-1 items-center border-b-2 py-3 ${communityTab === 'received' ? 'border-[#d97706]' : 'border-transparent'}`}
            onPress={openReceivedInvitations}
          >
            <AppText
              className={`text-base font-bold ${communityTab === 'received' ? 'text-[#1f1b17]' : 'text-[#8a8076]'}`}
            >
              Received
            </AppText>
          </Pressable>
          <Pressable
            accessibilityRole='tab'
            accessibilityState={{ selected: communityTab === 'members' }}
            className={`flex-1 items-center border-b-2 py-3 ${communityTab === 'members' ? 'border-[#d97706]' : 'border-transparent'}`}
            onPress={openMembers}
          >
            <AppText
              className={`text-base font-bold ${communityTab === 'members' ? 'text-[#1f1b17]' : 'text-[#8a8076]'}`}
            >
              Members
            </AppText>
          </Pressable>
        </View>
        {communityTab === 'create' ? (
          <>
            <View className='mt-6 gap-4'>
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
              <AppText className='font-bold text-[#1f1b17]'>
                Select a community
              </AppText>
              {isLoadingCommunities ? (
                <ActivityIndicator color='#d7263d' />
              ) : communities.length === 0 ? (
                <AppText className='text-[#6c6259]'>
                  Create a community to start inviting members.
                </AppText>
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
                    <AppText className='font-semibold text-[#1f1b17]'>
                      {community.communityName}
                    </AppText>
                  </Pressable>
                ))
              )}
            </View>
            <View className='mt-8 gap-4'>
              <View className='gap-1'>
                <InputField
                  icon='mail-outline'
                  label="Friend's email"
                  placeholder='friend@example.com'
                  value={email}
                  onChangeText={setEmail}
                />
                <View className='flex-row items-center gap-1'>
                  <Ionicons
                    name='information-circle-outline'
                    size={14}
                    color='#6c6259'
                  />
                  <AppText className='flex-1 text-xs text-[#6c6259]'>
                    The invited user must be registered on the platform.
                  </AppText>
                </View>
              </View>
              <PrimaryButton
                title={
                  isSending ? 'Inviting...' : 'Invite to selected community'
                }
                disabled={!email.trim() || !selectedCommunityId || isSending}
                onPress={sendInvitation}
              />
              {isSending && <ActivityIndicator color='#d7263d' />}
              {!!message && (
                <View
                  className={`rounded-lg border px-4 py-3 ${messageIsError ? 'border-rose-200 bg-rose-50' : 'border-emerald-200 bg-emerald-50'}`}
                >
                  <AppText
                    accessibilityRole={messageIsError ? 'alert' : undefined}
                    className={`text-center font-semibold ${messageIsError ? 'text-rose-700' : 'text-emerald-800'}`}
                  >
                    {message}
                  </AppText>
                </View>
              )}
            </View>
          </>
        ) : communityTab === 'received' ? (
          <View className='mt-6 gap-3'>
            {isLoadingInvitations && <ActivityIndicator color='#d7263d' />}
            {!!invitationError && (
              <AppText className='text-center text-rose-700'>
                {invitationError}
              </AppText>
            )}
            {!isLoadingInvitations &&
              (!invitationError || receivedInvitations.length > 0) && (
                <View className='gap-3'>
                  {receivedInvitations.length === 0 ? (
                    <AppText className='text-center text-[#6c6259]'>
                      No received invitations.
                    </AppText>
                  ) : (
                    receivedInvitations.map((invitation) => (
                      <View
                        key={invitation.communityId}
                        className='gap-3 rounded-lg border border-[#d8cfc3] bg-white p-4'
                      >
                        <View className='gap-1'>
                          <AppText className='text-lg font-bold text-[#1f1b17]'>
                            {invitation.communityName}
                          </AppText>
                          <AppText className='text-sm text-[#6c6259]'>
                            Invited by {invitation.ownerEmail}
                          </AppText>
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
        ) : (
          <View className='mt-6 gap-3'>
            {isLoadingMembers && <ActivityIndicator color='#d7263d' />}
            {!!membersError && (
              <AppText className='text-center text-rose-700'>{membersError}</AppText>
            )}
            {!isLoadingMembers && !membersError && (
              <View className='gap-3'>
                {members.length === 0 ? (
                  <AppText className='text-center text-[#6c6259]'>
                    No accepted members yet.
                  </AppText>
                ) : (
                  Array.from(membersByCommunity, ([communityId, community]) => (
                    <View
                      key={communityId}
                      className='rounded-lg border border-[#d8cfc3] bg-white p-4'
                    >
                      <View className='border-l-4 border-[#d97706] pl-3'>
                        <AppText className='text-xl font-black text-[#1f1b17]'>
                          {community.name}
                        </AppText>
                      </View>
                      {community.members.map((member) => {
                        const fullName = [member.firstName, member.lastName]
                          .filter(Boolean)
                          .join(' ');
                        return (
                          <View
                            key={member.userId}
                            className='mt-3 gap-1 border-t border-[#e8dfd2] pt-3'
                          >
                            <View className='flex-row items-center justify-between gap-3'>
                              <AppText className='flex-1 text-base font-bold text-[#1f1b17]'>
                                {fullName || member.email}
                                {member.isCurrentUser ? ' (Me)' : ''}
                              </AppText>
                              {member.isManager && (
                                <View className='flex-row items-center gap-1'>
                                  <AppText className='text-base text-[#d97706]'>
                                    ★
                                  </AppText>
                                  <AppText className='text-sm font-semibold text-[#8a5b00]'>
                                    Manager
                                  </AppText>
                                </View>
                              )}
                            </View>
                            <AppText className='text-sm text-[#6c6259]'>
                              {member.email}
                            </AppText>
                          </View>
                        );
                      })}
                    </View>
                  ))
                )}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
