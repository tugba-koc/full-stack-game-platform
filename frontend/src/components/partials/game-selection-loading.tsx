import PrimaryButton from '@/components/atoms/buttons/primary-button';
import React, { useEffect, useRef } from 'react';
import AppText from '@/components/atoms/text/app-text';
import {
  ActivityIndicator,
  Animated,
  useWindowDimensions,
  View
} from 'react-native';
import styles, { createDynamicStyles } from './styles/game-selection-loading.styles';

type GameSelectionLoadingProps = {
  number: number;
  isLoading: boolean;
};

const ballColors = ['#d7263d', '#2563eb', '#00875a', '#7b2cbf', '#e76f00'];

const GameSelectionLoading = ({
  number,
  isLoading,
}: GameSelectionLoadingProps) => {
  const { height: screenHeight } = useWindowDimensions();
  const ballColor = ballColors[number % ballColors.length];
  const dynamicStyles = createDynamicStyles(ballColor);
  const entrance = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(entrance, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    });

    animation.start();
    return () => animation.stop();
  }, [entrance]);

  return (
    <Animated.View
      style={[
        styles.screen,
        {
          minHeight: screenHeight,
          opacity: entrance,
          transform: [
            {
              scale: entrance.interpolate({
                inputRange: [0, 1],
                outputRange: [0.92, 1],
              }),
            },
          ],
        },
      ]}
    >
      <View style={styles.celebration}>
        <View style={[styles.halo, dynamicStyles.halo]} />
        <View style={[styles.optionFrame, dynamicStyles.optionFrame]}>
          <View style={styles.ballShadow}>
            <PrimaryButton
              className='h-36 w-36'
              title={String(number)}
              style={dynamicStyles.ballButton}
            />
          </View>
        </View>
      </View>
      <View style={styles.loadingStatus}>
        <ActivityIndicator
          animating={isLoading}
          accessibilityLabel='Waiting for game result'
          color='#e76f51'
          size='small'
        />
        <AppText style={styles.loadingText}>Checking your pick...</AppText>
      </View>
    </Animated.View>
  );
};

export default GameSelectionLoading;
