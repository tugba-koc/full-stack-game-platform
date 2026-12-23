import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  screen: {
    alignItems: 'center',
    backgroundColor: '#08090b',
    flex: 1,
    justifyContent: 'center',
    width: '100%',
  },
  eyebrow: {
    color: '#f4a261',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 12,
  },
  title: {
    color: '#fffaf0',
    fontSize: 34,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    color: '#b8c0c5',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 10,
    marginBottom: 28,
    maxWidth: 280,
    textAlign: 'center',
  },
  retryButton: {
    gap: 12,
    maxWidth: 260,
    width: '100%',
  },
  exitButton: {
    marginTop: 4,
  },
});
