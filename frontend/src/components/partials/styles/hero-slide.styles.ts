import { StyleSheet } from 'react-native';

export const createCardStyles = (width: number) =>
  StyleSheet.create({
    card: {
      height: 420,
      marginRight: 16,
      width,
    },
  });
