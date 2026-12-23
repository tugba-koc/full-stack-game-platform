import React from 'react';
import { cn } from '@/helper/cn';
import AppText from './app-text';

type WarningTextProps = {
  children: React.ReactNode;
  className?: string;
};

const WarningText = ({ children, className }: WarningTextProps) => (
  <AppText
    accessibilityRole='text'
    className={cn('text-amber-700', className)}
    variant='body'
  >
    {children}
  </AppText>
);

export default WarningText;
