import { StyleSheet } from 'react-native';

export default StyleSheet.create({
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
    borderColor: '#6d28d9',
    borderRadius: 100,
    borderWidth: 2,
    height: 196,
    opacity: 0.25,
    position: 'absolute',
    width: 196,
  },
  optionFrame: {
    alignItems: 'center',
    borderColor: '#6d28d9',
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
