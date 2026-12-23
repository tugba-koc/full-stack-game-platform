import React from 'react';
import AppText from '@/components/atoms/text/AppText';
import { Href, Link } from 'expo-router';
import { StyleSheet,
  View
} from 'react-native';
import { useTranslation } from 'react-i18next';
import Logo from './Logo';

type BrandProps = {
  color?: string;
  href?: Href;
};

const Brand = ({ color, href = '/' }: BrandProps) => {
  const { t } = useTranslation();

  return (
    <Link href={href}>
      <View className='items-center flex-row gap-2'>
        <Logo />
        <AppText
          className={`text-3xl font-black text-center ${color ?? 'text-red-600'}`}
          style={styles.name}
        >
          {t('home.brand')}
        </AppText>
      </View>
    </Link>
  );
};

export default Brand;

const styles = StyleSheet.create({
  name: {
    letterSpacing: 0.1,
    shadowColor: 'white',
    shadowOffset: { width: 20, height: 20 },
    shadowOpacity: 1,
    shadowRadius: 30,
    textShadowColor: 'white',
    textShadowOffset: { width: 20, height: 0 },
    textShadowRadius: 30,
  },
});
