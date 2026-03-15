import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CDProvider } from './src/context/CDContext';
import HomeScreen from './src/screens/HomeScreen';
import BorrowScreen from './src/screens/BorrowScreen';
import ReturnScreen from './src/screens/ReturnScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CDProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#1a1a2e' },
            headerTintColor: '#e8e6e3',
            headerTitleStyle: { fontWeight: '600' },
            contentStyle: { backgroundColor: '#0f0f1a' },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'CD Borrowing Manager' }}
          />
          <Stack.Screen
            name="Borrow"
            component={BorrowScreen}
            options={{ title: 'Borrow a CD' }}
          />
          <Stack.Screen
            name="Return"
            component={ReturnScreen}
            options={{ title: 'Return a CD' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CDProvider>
  );
}
