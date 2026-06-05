import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { ArrowLeft, TrendingUp, MessageSquare } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';
import * as scoringApi from '../api/scoring.api';

export default function BallByBallScreen({ route, navigation }) {
  const { id } = route.params || {};
  const [innings, setInnings] = useState(null);

  useEffect(() => {
    if (id) {
      scoringApi.getInnings(id).then(res => setInnings(res.data.data)).catch(console.error);
    }
  }, [id]);

  const ballColorOver = (ball) => {
    if(ball==='W') return 'bg-[#EF4444]';
    if(ball==='4') return 'bg-[#22C55E]';
    if(ball==='6') return 'bg-[#2563EB]';
    return 'bg-[#1E293B]';
  };

  const typeColor = (type) => {
    if(type==='wicket') return 'bg-[#EF4444]';
    if(type==='six') return 'bg-[#2563EB]';
    if(type==='four') return 'bg-[#22C55E]';
    return 'bg-[#1E293B]';
  };

  if (!innings) {
    return (
      <View className="flex-1 bg-[#0F172A] justify-center items-center">
        <Text className="text-white">Loading...</Text>
      </View>
    );
  }

  const currentOverObj = innings.overs?.[innings.overs.length - 1];
  const ballTimeline = innings.overs?.flatMap(o => o.deliveries.map(d => ({
    over: `${o.overNumber}.${d.ballNumber}`,
    ball: d.isWicket ? 'W' : (d.extraType === 'Wide' ? 'WD' : (d.extraType === 'No Ball' ? 'NB' : d.runs)),
    runs: d.runs,
    batsman: d.batsman?.name || 'Batsman',
    bowler: d.bowler?.name || 'Bowler',
    commentary: `${d.runs} runs${d.isWicket ? ' and WICKET!' : ''}`,
    type: d.isWicket ? 'wicket' : (d.runs === 6 ? 'six' : (d.runs === 4 ? 'four' : 'normal'))
  }))).reverse() || [];

  return (
    <ScrollView className="flex-1 bg-[#0F172A]">
      <View className="bg-[#2563EB] pt-12 pb-8 px-6">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mb-4 bg-white/10 w-10 h-10 rounded-lg justify-center items-center">
          <ArrowLeft size={20} color="#fff" />
        </TouchableOpacity>
        <Text className="text-2xl font-bold text-white">Ball by Ball</Text>
      </View>
      <View className="px-4 -mt-4 mb-10">
        <GlassCard className="mb-4 border-[#2563EB]/50 bg-[#2563EB]/10">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-xs text-[#94A3B8] mb-1">Current Score</Text>
              <Text className="text-3xl font-bold text-[#2563EB]">{innings.totalRuns}/{innings.totalWickets}</Text>
            </View>
            <View className="items-end">
              <Text className="text-xs text-[#94A3B8] mb-1">Overs</Text>
              <Text className="text-3xl font-bold text-[#F97316]">{innings.totalOvers}</Text>
            </View>
          </View>
        </GlassCard>

        {currentOverObj && (
          <GlassCard className="mb-6">
            <View className="flex-row items-center mb-3">
              <TrendingUp size={20} color="#2563EB" />
              <Text className="font-semibold text-white ml-2">Over {currentOverObj.overNumber} Summary</Text>
            </View>
            <View className="flex-row gap-2 mb-3">
              {currentOverObj.deliveries.map((d,idx) => {
                const ballStr = d.isWicket ? 'W' : (d.extraType === 'Wide' ? 'WD' : (d.extraType === 'No Ball' ? 'NB' : d.runs.toString()));
                return (
                  <View key={idx} className={`flex-1 h-10 rounded-lg justify-center items-center ${ballColorOver(ballStr)}`}>
                    <Text className="font-bold text-white">{ballStr}</Text>
                  </View>
                );
              })}
            </View>
            <View className="bg-[#1E293B] rounded-lg p-3 flex-row justify-between items-center">
              <View>
                <Text className="text-xs text-[#94A3B8]">Runs</Text>
                <Text className="text-xl font-bold text-[#2563EB]">{currentOverObj.runs}</Text>
              </View>
              <View className="items-end">
                <Text className="text-xs text-[#94A3B8]">Wickets</Text>
                <Text className="text-xl font-bold text-[#EF4444]">{currentOverObj.wickets}</Text>
              </View>
            </View>
          </GlassCard>
        )}

        <View className="flex-row items-center mb-4">
          <MessageSquare size={20} color="#22C55E" />
          <Text className="font-semibold text-white ml-2">Commentary</Text>
        </View>

        <View className="space-y-4">
          {ballTimeline.map((ball,idx)=>(
            <GlassCard key={idx} className="mb-4">
              <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center">
                  <View className={`w-10 h-10 rounded-full justify-center items-center ${typeColor(ball.type)}`}>
                    <Text className="font-bold text-white">{ball.ball}</Text>
                  </View>
                  <Text className="font-semibold text-white ml-3">Over {ball.over}</Text>
                </View>
                {ball.type==='wicket' && <View className="bg-[#EF4444]/20 px-3 py-1 rounded-full"><Text className="text-xs font-semibold text-[#EF4444]">WICKET</Text></View>}
                {ball.type==='six' && <View className="bg-[#2563EB]/20 px-3 py-1 rounded-full"><Text className="text-xs font-semibold text-[#2563EB]">SIX!</Text></View>}
                {ball.type==='four' && <View className="bg-[#22C55E]/20 px-3 py-1 rounded-full"><Text className="text-xs font-semibold text-[#22C55E]">FOUR!</Text></View>}
              </View>
              <View className="bg-[#1E293B]/50 rounded-lg p-3 mb-3 flex-row justify-between">
                <Text className="text-xs"><Text className="text-[#94A3B8]">Batsman:</Text> <Text className="font-semibold text-white">{ball.batsman}</Text></Text>
                <Text className="text-xs"><Text className="text-[#94A3B8]">Bowler:</Text> <Text className="font-semibold text-white">{ball.bowler}</Text></Text>
              </View>
              <Text className="text-sm text-[#94A3B8] leading-5">{ball.commentary}</Text>
            </GlassCard>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
