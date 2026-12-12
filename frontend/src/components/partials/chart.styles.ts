import { StyleSheet } from 'react-native';

export const createChartPlotStyle = (width: number) =>
  StyleSheet.create({
    plot: {
      height: 224,
      width,
    },
  }).plot;
