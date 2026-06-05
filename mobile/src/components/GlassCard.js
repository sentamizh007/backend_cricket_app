import React from 'react';
import { View } from 'react-native';

export default function GlassCard({ children, style }) {
  return (
    <View className="bg-[#1E293B]/60 rounded-2xl border border-white/10 p-4" style={style}>
      {children}
    </View>
  );
}
