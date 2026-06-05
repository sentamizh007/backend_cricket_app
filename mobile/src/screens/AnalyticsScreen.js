import React from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';
import { Target, Activity, Zap, TrendingUp } from 'lucide-react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import GlassCard from '../components/GlassCard';

export default function AnalyticsScreen() {
  const screenWidth = Dimensions.get('window').width - 48; // padding
  
  const lineData = {
    labels: ['0', '4', '8', '12', '16', '20'],
    datasets: [
      { data: [0, 35, 68, 105, 142, 168], color: (opacity = 1) => `rgba(249, 115, 22, ${opacity})`, strokeWidth: 3 },
      { data: [0, 42, 72, 118, 165, 185], color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`, strokeWidth: 3 }
    ],
    legend: ["Team B", "Team A"]
  };

  const barData = {
    labels: ['0-5', '6-10', '11-15', '16-20'],
    datasets: [{ data: [7.2, 9.4, 8.8, 11.2] }]
  };

  const chartConfig = {
    backgroundColor: '#1E293B',
    backgroundGradientFrom: '#1E293B',
    backgroundGradientTo: '#1E293B',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`,
    propsForDots: { r: "0" }
  };

  return (
    <ScrollView className="flex-1 bg-[#0F172A]">
      <View className="bg-[#2563EB] pt-12 pb-8 px-6">
        <Text className="text-3xl font-bold mb-1 text-white">AI Match Insights</Text>
        <Text className="text-blue-100 text-sm">Powered by Advanced Analytics</Text>
      </View>
      <View className="px-4 -mt-4 mb-10 space-y-4">
        <View className="flex-row justify-between mb-4">
          <GlassCard className="w-[48%] border-[#2563EB]/30 bg-[#2563EB]/10">
            <View className="flex-row items-center justify-between mb-2">
              <Target size={20} color="#2563EB" />
              <TrendingUp size={16} color="#22C55E" />
            </View>
            <Text className="text-3xl font-bold text-[#2563EB]">68%</Text>
            <Text className="text-xs text-[#94A3B8] mt-1">CSK Win Prob</Text>
          </GlassCard>
          <GlassCard className="w-[48%] border-[#F97316]/30 bg-[#F97316]/10">
            <View className="flex-row items-center justify-between mb-2">
              <Zap size={20} color="#F97316" />
              <Activity size={16} color="#F97316" />
            </View>
            <Text className="text-3xl font-bold text-[#F97316]">172</Text>
            <Text className="text-xs text-[#94A3B8] mt-1">Projected Score</Text>
          </GlassCard>
        </View>

        <GlassCard className="mb-4">
          <View className="flex-row items-center mb-4">
            <Activity size={20} color="#2563EB" />
            <Text className="font-semibold text-white ml-2">Run Comparison</Text>
          </View>
          <LineChart
            data={lineData}
            width={screenWidth}
            height={200}
            chartConfig={chartConfig}
            bezier
            style={{ borderRadius: 12, marginVertical: 8 }}
          />
        </GlassCard>

        <GlassCard>
          <View className="flex-row items-center mb-4">
            <TrendingUp size={20} color="#22C55E" />
            <Text className="font-semibold text-white ml-2">Run Rate by Phase</Text>
          </View>
          <BarChart
            data={barData}
            width={screenWidth}
            height={200}
            yAxisSuffix=""
            chartConfig={{...chartConfig, color: () => '#2563EB'}}
            style={{ borderRadius: 12 }}
          />
        </GlassCard>
      </View>
    </ScrollView>
  );
}
