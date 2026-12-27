import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		justifyContent: 'space-between',
		padding: 24,
	},
	label: {
		color: '#52635e',
		fontSize: 12,
		fontWeight: '700',
	},
	content: {
		alignSelf: 'center',
		gap: 12,
		maxWidth: 440,
		width: '100%',
	},
	title: {
		color: '#182e29',
		fontSize: 30,
		fontWeight: '700',
		lineHeight: 40,
	},
	icon: {
		alignSelf: 'center',
	},
	message: {
		color: '#52635e',
		fontSize: 16,
		lineHeight: 24,
	},
	actions: {
		alignSelf: 'center',
		gap: 8,
		maxWidth: 440,
		width: '100%',
	},
	primaryButton: {
		alignItems: 'center',
		borderRadius: 8,
		justifyContent: 'center',
		minHeight: 50,
	},
	primaryButtonText: {
		color: '#fff',
		fontSize: 16,
		fontWeight: '700',
	},
	secondaryButton: {
		alignItems: 'center',
		justifyContent: 'center',
		minHeight: 44,
	},
	secondaryButtonText: {
		color: '#34574d',
		fontSize: 15,
		fontWeight: '600',
	},
});

export default styles;