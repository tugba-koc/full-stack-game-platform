import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  timerPanel: {
    width: '100%',
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginBottom: 2,
  },
  timerHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  timerEyebrow: {
    color: '#78716c',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  timerDigits: {
    color: '#44403c',
    fontSize: 16,
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
  },
  progressTrack: {
    backgroundColor: '#ded8cf',
    borderRadius: 4,
    height: 3,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: '#e76f51',
    borderRadius: 4,
    height: '100%',
  },
  progressFillComplete: {
    backgroundColor: '#e76f51',
  },
});
