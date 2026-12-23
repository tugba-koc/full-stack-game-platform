import React from 'react';
import { Text, TextProps } from 'react-native';
import { cn } from '@/helper/cn';

const textVariants = {
  body: 'text-sm leading-6 text-[#5b5149]',
  eyebrow: 'text-xs font-bold uppercase tracking-[2px] text-[#9a5b38]',
  heading: 'text-2xl font-black text-[#1f1b17]',
  title: 'text-xl font-black text-[#1f1b17]',
} as const;

type AppTextProps = TextProps & {
  variant?: keyof typeof textVariants;
  className?: string;
};

const AppText = ({
  children,
  className,
  variant = 'body',
  ...props
}: AppTextProps) => (
  <Text {...props} className={cn(textVariants[variant], className)}>
    {children}
  </Text>
);

export default AppText;
