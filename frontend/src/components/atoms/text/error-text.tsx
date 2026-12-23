import React from 'react';
import { cn } from '@/helper/cn';
import AppText from './app-text';

type ErrorTextProps = {
  children: React.ReactNode;
  className?: string;
};

const ErrorText = ({ children, className }: ErrorTextProps) => (
  <AppText
    accessibilityRole='alert'
    className={cn('text-rose-600', className)}
    variant='body'
  >
    {children}
  </AppText>
);

export default ErrorText;
