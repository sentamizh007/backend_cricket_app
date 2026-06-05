import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Play, Plus, Users, UserPlus, TrendingUp, Award, ChevronRight } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';
import * as matchesApi from '../api/matches.api';

export default function HomeScreen({ navigation }) {
  const [liveMatches, setLiveMatches] = useState([]);
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [completedMatches, setCompletedMatches] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchMatches = async () => {
    try {
      const [liveRes, upcomingRes, completedRes] = await Promise.all([
        matchesApi.getLiveMatches(),
        matchesApi.getUpcomingMatches(),
        matchesApi.getCompletedMatches()
      ]);
      setLiveMatches(liveRes.data.data);
      setUpcomingMatches(upcomingRes.data.data);
      setCompletedMatches(completedRes.data.data);
    } catch (error) {
      console.error("Error fetching matches", error);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await fetchMatches();
    setRefreshing(false);
  }, []);

  const quickActions = [
    { icon: Play, label: 'Start Match', color: 'bg-[#2563EB]', route: 'MatchSetup' },
    { icon: Plus, label: 'Create Tournament', color: 'bg-[#F97316]', route: 'Tournaments' },
    { icon: Users, label: 'Add Team', color: 'bg-[#22C55E]', route: 'Tournaments' },
    { icon: UserPlus, label: 'Add Player', color: 'bg-[#EF4444]', route: 'Tournaments' },
  ];

  return (
    <View className="flex-1 bg-[#0F172A]">
      <View className="bg-[#2563EB] pt-12 pb-8 px-6">
        <Text className="text-3xl font-bold mb-1 text-white">Cricket Score Pro</Text>
        <Text className="text-blue-100 text-sm">The Ultimate Cricket Scoring Experience</Text>
      </View>
      
      <ScrollView 
        className="px-4 -mt-4" 
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff"/>}
      >
        <GlassCard className="mb-6">
          <Text className="font-semibold mb-3 text-white text-lg">Quick Actions</Text>
          <View className="flex-row flex-wrap justify-between">
            {quickActions.map(action => {
              const Icon = action.icon;
              return (
                <TouchableOpacity 
                  key={action.label} 
                  onPress={() => navigation.navigate(action.route)}
                  className={`${action.color} p-4 rounded-xl flex items-center justify-center mb-3 w-[48%]`}
                >
                  <Icon size={24} color="#fff" />
                  <Text className="text-sm font-medium text-white mt-2">{action.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </GlassCard>

        <Text className="font-semibold text-lg text-white mb-3">Live Matches</Text>
        {liveMatches.length > 0 ? liveMatches.map(match => (
          <TouchableOpacity key={match._id} onPress={() => navigation.navigate('LiveMatch')}>
            <GlassCard className="mb-4 border-[#22C55E]/50">
              <View className="flex-row items-center gap-2 mb-3">
                <View className="w-2 h-2 bg-[#22C55E] rounded-full" />
                <Text className="text-[#22C55E] font-semibold text-sm uppercase">Live Match</Text>
              </View>
              <Text className="font-semibold text-white mb-1">{match.teamA?.teamName || 'Team A'} vs {match.teamB?.teamName || 'Team B'}</Text>
              <View className="bg-[#2563EB]/20 rounded-lg p-2 items-center mt-2">
                <Text className="text-sm font-medium text-[#60A5FA]">In Progress</Text>
              </View>
            </GlassCard>
          </TouchableOpacity>
        )) : (
          <TouchableOpacity onPress={() => navigation.navigate('LiveMatch')}>
            <GlassCard className="mb-6 border-[#22C55E]/30 opacity-80">
              <View className="flex-row items-center gap-2 mb-3">
                <View className="w-2 h-2 bg-[#94A3B8] rounded-full" />
                <Text className="text-[#94A3B8] font-semibold text-sm uppercase">Demo Match</Text>
              </View>
              <Text className="font-semibold text-white">Mumbai Indians vs Chennai Super Kings</Text>
              <View className="bg-[#2563EB]/20 rounded-lg p-2 items-center mt-3">
                <Text className="text-sm font-medium text-[#60A5FA]">CSK need 44 runs in 22 balls</Text>
              </View>
            </GlassCard>
          </TouchableOpacity>
        )}

        <Text className="font-semibold text-lg text-white mb-3">Upcoming Matches</Text>
        {upcomingMatches.length > 0 ? upcomingMatches.map(match => (
          <GlassCard key={match._id} className="mb-4">
            <Text className="font-medium text-sm text-white text-center">
              {match.teamA?.teamName} vs {match.teamB?.teamName}
            </Text>
            <Text className="text-xs text-[#94A3B8] text-center mt-2">{new Date(match.createdAt).toLocaleDateString()} • {match.venue}</Text>
          </GlassCard>
        )) : (
          <Text className="text-sm text-[#94A3B8] text-center mb-6">No upcoming matches.</Text>
        )}

        <View className="h-10" />
      </ScrollView>
    </View>
  );
}
