import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  screen: {
    backgroundColor: '#08090b',
    flex: 1,
    width: '100%',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  main: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
    paddingTop: 24,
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
    lineHeight: 44,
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
    maxWidth: 260,
    width: '100%',
  },
  homeAction: {
    alignSelf: 'center',
    maxWidth: 260,
    paddingTop: 24,
    width: '100%',
  },
});
