import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import { User, LogOut } from 'lucide-react-native';

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);

  return (
    <View className="flex-1 bg-[#0F172A] p-4 pt-12">
      <Text className="text-2xl font-bold mb-4 text-white">Profile</Text>
      <GlassCard className="items-center p-6">
        <View className="w-20 h-20 bg-[#2563EB] rounded-full items-center justify-center mb-4">
          <User size={40} color="#fff" />
        </View>
        <Text className="text-xl font-bold text-white">{user?.name}</Text>
        <Text className="text-[#94A3B8] text-sm mb-2">{user?.email}</Text>
        <View className="px-3 py-1 bg-[#2563EB]/20 rounded-full mb-6">
          <Text className="text-[#60A5FA] text-xs font-semibold">{user?.role}</Text>
        </View>
        
        <TouchableOpacity 
          onPress={logout}
          className="flex-row items-center justify-center bg-red-500/20 px-6 py-3 rounded-xl w-full"
        >
          <LogOut size={18} color="#EF4444" />
          <Text className="text-[#EF4444] font-bold ml-2">Logout</Text>
        </TouchableOpacity>
      </GlassCard>
    </View>
  );
}
