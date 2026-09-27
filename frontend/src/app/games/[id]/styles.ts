import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  gameContent: {
    alignItems: 'center',
    gap: 18,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 32,
    width: '100%',
  },
  prompt: {
    color: '#292524',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    backgroundColor: '#f6efe5',
    paddingVertical: 8,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderRadius: 8,
  },
  optionFrame: {
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: 999,
    borderWidth: 2,
    height: 108,
    justifyContent: 'center',
    width: 108,
  },
  ballShadow: {
    borderRadius: 48,
    elevation: 6,
    shadowColor: '#7f1d1d',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  selectedOptionFrame: {
    borderColor: '#15803d',
  },
  selectionText: {
    color: '#166534',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 8,
  },
});

export default styles;
