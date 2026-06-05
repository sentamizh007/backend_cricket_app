import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import { SocketProvider } from './src/context/SocketContext';
import { MatchProvider } from './src/context/MatchContext';
import AppNavigator from './src/navigation/AppNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <SocketProvider>
          <MatchProvider>
            <StatusBar style="light" />
            <AppNavigator />
          </MatchProvider>
        </SocketProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
