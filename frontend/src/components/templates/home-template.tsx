import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AnimatedBackground,
  EntranceDescription,
} from '@/components/partials';
import HomeSections from '@/components/organisms/home-sections';
import { homeStyles } from '@/components/partials/styles/home.styles';

const HomeTemplate = () => (
  <SafeAreaView style={homeStyles.safeArea}>
    <AnimatedBackground />
    <ScrollView
      className='flex-1'
      contentContainerStyle={homeStyles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <EntranceDescription />
      <HomeSections />
    </ScrollView>
  </SafeAreaView>
);

export default HomeTemplate;
