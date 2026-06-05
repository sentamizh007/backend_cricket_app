import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Keeping role as Player by default for mobile simplicity
  const role = 'Player';
  const { register } = useContext(AuthContext);

  const handleRegister = async () => {
    const success = await register({ name, email, password, role });
    if (!success) {
      Alert.alert('Error', 'Registration failed');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 bg-[#0F172A]">
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 16 }}>
        <GlassCard className="p-6">
          <Text className="text-3xl font-bold text-center mb-6 text-[#2563EB]">Cricket Score Pro</Text>
          <Text className="text-xl font-semibold mb-6 text-center text-white">Create an account</Text>
          
          <View className="mb-4">
            <Text className="text-sm text-[#94A3B8] mb-1">Name</Text>
            <TextInput 
              value={name}
              onChangeText={setName}
              className="w-full bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 text-white"
            />
          </View>
          <View className="mb-4">
            <Text className="text-sm text-[#94A3B8] mb-1">Email</Text>
            <TextInput 
              value={email}
              onChangeText={setEmail}
              className="w-full bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 text-white"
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
              secureTextEntry
            />
          </View>
          <TouchableOpacity onPress={handleRegister} className="w-full bg-[#2563EB] py-3 rounded-xl">
            <Text className="text-center text-white font-bold text-lg">Register</Text>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => navigation.navigate('Login')} className="mt-6">
            <Text className="text-center text-[#94A3B8]">
              Already have an account? <Text className="text-[#2563EB] font-bold">Log in</Text>
            </Text>
          </TouchableOpacity>
        </GlassCard>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
