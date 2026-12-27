import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 28,
    paddingBottom: 40,
  },
  homeAction: {
    marginTop: 'auto',
    paddingTop: 24,
  },
  eyebrow: {
    color: '#57534e',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 24,
  },
  result: {
    alignItems: 'center',
    alignSelf: 'center',
    gap: 16,
    maxWidth: 440,
    width: '100%',
  },
  title: {
    color: '#292524',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  amount: {
    color: '#d7263d',
    fontSize: 72,
    fontWeight: '800',
    lineHeight: 80,
  },
  amountWon: {
    color: '#16a34a',
  },
  amountRow: {
    alignItems: 'baseline',
    flexDirection: 'row',
    gap: 4,
  },
  currency: {
    color: '#57534e',
    fontSize: 24,
    fontWeight: '700',
  },
  description: {
    color: '#44403c',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  selectedNumber: {
    color: '#292524',
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
    textAlign: 'center',
  },
  selectedNumberValue: {
    color: '#d7263d',
    fontWeight: '800',
  },
  date: {
    color: '#78716c',
    fontSize: 14,
  },
  transactionId: {
    color: '#78716c',
    fontSize: 12,
    textAlign: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  noticeCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    maxWidth: 440,
    width: '100%',
    gap: 16,
  },
  noticeTitle: {
    color: '#292524',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  noticeBody: {
    color: '#44403c',
    fontSize: 16,
    lineHeight: 24,
  },
  dismissButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#292524',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  dismissText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default styles;
