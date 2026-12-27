import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs, usePathname } from 'expo-router';
import { BOTTOM_TABS } from '@/constants/bottom-tabs';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import AccountHeader from '@/components/organisms/account-header';
import useGetUser from '@/hooks/use-get-user';

function TabAccountHeader({ isAuthenticated }: { isAuthenticated: boolean }) {
  const { user } = useGetUser();
  return <AccountHeader firstName={user?.firstName} showLogout={isAuthenticated} />;
}

export default function TabsLayout() {
  const { t } = useTranslation();
  const [hasToken, setHasToken] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let isActive = true;

    const checkToken = async () => {
      try {
        const token = await SecureStore.getItemAsync('token');
        if (isActive) setHasToken(Boolean(token));
      } catch (error) {
        console.error('Error reading session:', error);
        if (isActive) setHasToken(false);
      }
    };

    void checkToken();
    return () => {
      isActive = false;
    };
  }, [pathname]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#d7263d',
        tabBarInactiveTintColor: '#8a8076',
        tabBarStyle: {
          backgroundColor: '#fffaf4',
          borderTopColor: '#e8dfd2',
        },
      }}
    >
      {BOTTOM_TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: t(tab.titleKey),
            headerShown: tab.name !== 'index',
            header: () => (
              <TabAccountHeader key={String(hasToken)} isAuthenticated={hasToken} />
            ),
            href:
              (tab.name === 'account' || tab.name === 'community') && !hasToken
                ? null
                : undefined,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={tab.icon} color={color} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
