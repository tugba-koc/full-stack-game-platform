import React from 'react';
import AppText from '@/components/atoms/text/app-text';
import { Href, Link } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Logo from './logo-item';
import styles from './styles/brand.styles';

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
