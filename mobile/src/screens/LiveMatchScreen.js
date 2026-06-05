import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Undo, Edit3, SkipForward, Users, MessageSquare } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';
import { MatchContext } from '../context/MatchContext';
import * as scoringApi from '../api/scoring.api';

export default function LiveMatchScreen({ navigation }) {
  const { activeMatch, innings } = useContext(MatchContext);

  const currentScore = innings ? {
    runs: innings.totalRuns,
    wickets: innings.totalWickets,
    overs: innings.totalOvers
  } : { runs: 142, wickets: 4, overs: 16.2 };

  const currentOver = innings?.overs?.[innings.overs.length - 1];
  const balls = currentOver?.deliveries?.map(d => d.isWicket ? 'W' : (d.extraType === 'Wide' ? 'WD' : (d.extraType === 'No Ball' ? 'NB' : d.runs.toString()))) || ['1','4','0','W','6','WD'];

  const scoringButtons = [
    { label:'0', value:0, color:'bg-[#1E293B]' },
    { label:'1', value:1, color:'bg-[#1E293B]' },
    { label:'2', value:2, color:'bg-[#1E293B]' },
    { label:'3', value:3, color:'bg-[#1E293B]' },
    { label:'4', value:4, color:'bg-[#22C55E]' },
    { label:'6', value:6, color:'bg-[#2563EB]' },
    { label:'W', value:'W', color:'bg-[#EF4444]' },
    { label:'WD', value:'WD', color:'bg-[#F97316]' },
    { label:'NB', value:'NB', color:'bg-[#F97316]' },
  ];

  const handleScore = async (btn) => {
    if (!innings) return;
    try {
      const delivery = {
        bowler: '654321098765432109876543',
        batsman: '123456789012345678901234',
        nonStriker: '123456789012345678901235',
        runs: typeof btn.value === 'number' ? btn.value : 0,
        extras: (btn.value === 'WD' || btn.value === 'NB') ? 1 : 0,
        extraType: btn.value === 'WD' ? 'Wide' : (btn.value === 'NB' ? 'No Ball' : null),
        isWicket: btn.value === 'W',
      };
      await scoringApi.addDelivery(innings._id, delivery);
    } catch (e) {
      console.error(e);
    }
  };

  const handleUndo = async () => {
    if (!innings) return;
    try {
      await scoringApi.undoLastDelivery(innings._id);
    } catch (e) {
      console.error(e);
    }
  }

  const ballColor = (ball) => {
    if(ball==='W') return 'bg-[#EF4444]';
    if(ball==='4') return 'bg-[#22C55E]';
    if(ball==='6') return 'bg-[#2563EB]';
    if(ball==='WD'||ball==='NB') return 'bg-[#F97316]';
    return 'bg-[#1E293B]';
  };

  return (
    <ScrollView className="flex-1 bg-[#0F172A]">
      <View className="bg-[#2563EB] pt-12 pb-8 px-4">
        <View className="flex-row items-center gap-2 mb-4">
          <View className="w-2 h-2 bg-[#22C55E] rounded-full" />
          <Text className="text-[#22C55E] font-semibold text-sm uppercase">Live Match</Text>
        </View>
        
        <View className="bg-white/20 rounded-xl p-3 border-2 border-[#22C55E]/50">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-bold text-white text-lg">Batting Team</Text>
              <Text className="text-xs text-blue-100">{currentScore.overs} overs</Text>
            </View>
            <View className="items-end">
              <Text className="text-3xl font-bold text-white">{currentScore.runs}/{currentScore.wickets}</Text>
              <Text className="text-xs text-blue-100">RR: {(currentScore.runs / Math.max(1, Math.floor(currentScore.overs) + (currentScore.overs%1)*10/6)).toFixed(2)}</Text>
            </View>
          </View>
        </View>
        <View className="mt-3 bg-[#2563EB]/30 rounded-lg p-2 items-center">
          <Text className="text-sm font-medium text-white">Innings Ongoing</Text>
        </View>
      </View>
      
      <View className="px-4 -mt-4 mb-10">
        <GlassCard className="mb-4">
          <Text className="text-xs text-[#94A3B8] uppercase mb-3 font-bold">Quick Score</Text>
          <View className="flex-row flex-wrap justify-between">
            {scoringButtons.map(btn => (
              <TouchableOpacity key={btn.label} onPress={()=>handleScore(btn)}
                className={`${btn.color} h-16 w-[31%] rounded-xl justify-center items-center mb-3 shadow-lg`}>
                <Text className="font-bold text-2xl text-white">{btn.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </GlassCard>

        <View className="flex-row flex-wrap justify-between mb-4">
          <TouchableOpacity onPress={handleUndo} className="bg-[#1E293B] h-14 w-[48%] rounded-xl flex-row items-center justify-center mb-3">
            <Undo size={18} color="#fff" />
            <Text className="font-semibold text-white ml-2">Undo Ball</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#1E293B] h-14 w-[48%] rounded-xl flex-row items-center justify-center mb-3">
            <Edit3 size={18} color="#fff" />
            <Text className="font-semibold text-white ml-2">Edit Ball</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#2563EB] h-14 w-[48%] rounded-xl flex-row items-center justify-center">
            <SkipForward size={18} color="#fff" />
            <Text className="font-semibold text-white ml-2">End Over</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#F97316] h-14 w-[48%] rounded-xl flex-row items-center justify-center">
            <Users size={18} color="#fff" />
            <Text className="font-semibold text-white ml-2">Bowler</Text>
          </TouchableOpacity>
        </View>

        <GlassCard>
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-xs text-[#94A3B8] uppercase font-bold">This Over</Text>
            <TouchableOpacity onPress={() => navigation.navigate('BallByBall', { id: innings?._id })} className="flex-row items-center">
              <MessageSquare size={12} color="#2563EB" />
              <Text className="text-[#2563EB] text-xs font-semibold ml-1">Commentary</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-2">
            {balls.map((ball,idx) => (
              <View key={idx} className={`w-10 h-10 rounded-lg justify-center items-center mr-2 ${ballColor(ball)}`}>
                <Text className="font-bold text-white">{ball}</Text>
              </View>
            ))}
          </ScrollView>
        </GlassCard>
      </View>
    </ScrollView>
  );
}
