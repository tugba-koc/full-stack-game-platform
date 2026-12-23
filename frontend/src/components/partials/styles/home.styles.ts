import { StyleSheet } from 'react-native';
import { colorTokens } from '@/theme/tokens';

export const homeStyles = StyleSheet.create({
  safeArea: {
    backgroundColor: colorTokens.background,
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
});

export const heroStyles = StyleSheet.create({
  cardImage: {
    borderRadius: 28,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
});
