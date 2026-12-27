import AppButton from '@/components/atoms/buttons/app-button';
import React, { useEffect, useRef } from 'react';
import AppText from '@/components/atoms/text/app-text';
import {
  ActivityIndicator,
  Animated,
  useWindowDimensions,
  View
} from 'react-native';
import styles from './styles/game-selection-loading.styles';

type GameSelectionLoadingProps = {
  number: number;
};

const GameSelectionLoading = ({
  number,
}: GameSelectionLoadingProps) => {
  const { height: screenHeight } = useWindowDimensions();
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
        <View style={styles.halo} />
        <View style={styles.optionFrame}>
          <View style={styles.ballShadow}>
            <AppButton
              variant='game'
              className='h-36 w-36'
              title={String(number)}
            />
          </View>
        </View>
      </View>
      <View style={styles.loadingStatus}>
        <ActivityIndicator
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
