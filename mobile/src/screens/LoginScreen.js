import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    const success = await login({ email, password });
    if (!success) {
      Alert.alert('Error', 'Invalid credentials');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-[#0F172A] justify-center p-4">
      <GlassCard className="p-6">
        <Text className="text-3xl font-bold text-center mb-6 text-[#2563EB]">Cricket Score Pro</Text>
        <Text className="text-xl font-semibold mb-6 text-center text-white">Login to your account</Text>
        
        <View className="mb-4">
          <Text className="text-sm text-[#94A3B8] mb-1">Email</Text>
          <TextInput 
            value={email}
            onChangeText={setEmail}
            className="w-full bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 text-white"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
        <View className="mb-6">
          <Text className="text-sm text-[#94A3B8] mb-1">Password</Text>
          <TextInput 
            value={password}
            onChangeText={setPassword}
            className="w-full bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 text-white"
            placeholderTextColor="#94A3B8"
            secureTextEntry
          />
        </View>
        <TouchableOpacity onPress={handleLogin} className="w-full bg-[#2563EB] py-3 rounded-xl">
          <Text className="text-center text-white font-bold text-lg">Login</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => navigation.navigate('Register')} className="mt-6">
          <Text className="text-center text-[#94A3B8]">
            Don't have an account? <Text className="text-[#2563EB] font-bold">Sign up</Text>
          </Text>
        </TouchableOpacity>
      </GlassCard>
    </KeyboardAvoidingView>
  );
}
