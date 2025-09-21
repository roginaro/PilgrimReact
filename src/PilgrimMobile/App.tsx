import React from 'react';
import Constants from 'expo-constants';
import RootNavigator from './app/navigation';

export default function App() {
  const apiUrl = (Constants.expoConfig?.extra as any)?.API_URL as string;
  return <RootNavigator apiUrl={apiUrl} />;
}
