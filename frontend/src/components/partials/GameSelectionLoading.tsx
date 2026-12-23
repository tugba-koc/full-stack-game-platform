import PrimaryButton from '@/components/atoms/buttons/PrimaryButton';
import React, { useEffect, useRef } from 'react';
import AppText from '@/components/atoms/text/AppText';
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  useWindowDimensions,
  View
} from 'react-native';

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
  const dynamicStyles = StyleSheet.create({
    ballButton: {
      backgroundColor: ballColor,
    },
    halo: {
      borderColor: ballColor,
    },
    optionFrame: {
      borderColor: ballColor,
    },
  });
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

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    width: '100%',
  },
  celebration: {
    alignItems: 'center',
    height: 240,
    justifyContent: 'center',
    width: 260,
  },
  halo: {
    borderRadius: 100,
    borderWidth: 2,
    height: 196,
    opacity: 0.25,
    position: 'absolute',
    width: 196,
  },
  optionFrame: {
    alignItems: 'center',
    borderColor: '#15803d',
    borderRadius: 999,
    borderWidth: 2,
    height: 164,
    justifyContent: 'center',
    width: 164,
  },
  ballShadow: {
    borderRadius: 72,
    elevation: 8,
    shadowColor: '#292524',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  loadingStatus: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginTop: 30,
  },
  loadingText: {
    color: '#57534e',
    fontSize: 15,
    fontWeight: '600',
  },
});
