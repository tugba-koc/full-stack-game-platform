import { Href, Redirect } from 'expo-router';

export default function RootHomeRedirect() {
  return <Redirect href={'/(tabs)' as Href} />;
}
