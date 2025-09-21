import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';

type RootStackParamList = {  Home: undefined;};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator({ apiUrl }: { apiUrl: string }) {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" options={{ title: 'Pilgrim' }}>
          {() => <HomeScreen apiUrl={apiUrl} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
