import React, { useState, useEffect, useContext } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { ArrowLeft, MapPin, Trophy, Users } from 'lucide-react-native';
import GlassCard from '../components/GlassCard';
import * as matchesApi from '../api/matches.api';
import * as teamsApi from '../api/teams.api';
import * as scoringApi from '../api/scoring.api';
import { MatchContext } from '../context/MatchContext';

export default function MatchSetupScreen({ navigation }) {
  const { setActiveMatch, setInnings } = useContext(MatchContext);
  const [teams, setTeams] = useState([]);
  const [team1, setTeam1] = useState('');
  const [team2, setTeam2] = useState('');
  const [venue, setVenue] = useState('');
  const [overs, setOvers] = useState('20');

  useEffect(() => {
    teamsApi.getTeams().then(res => {
      setTeams(res.data.data);
    }).catch(console.error);
  }, []);

  const handleStartMatch = async () => {
    try {
      const matchRes = await matchesApi.createMatch({
        teamA: team1,
        teamB: team2,
        venue,
        overs: parseInt(overs),
        status: 'Live'
      });
      const match = matchRes.data.data;
      
      const innRes = await scoringApi.startInnings({
        match: match._id,
        battingTeam: team1,
        bowlingTeam: team2
      });

      setActiveMatch(match);
      setInnings(innRes.data.data);
      navigation.replace('Main'); // Reset to tabs
      navigation.navigate('LiveMatch');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to start match');
    }
  };

  return (
    <ScrollView className="flex-1 bg-[#0F172A]">
      <View className="bg-[#2563EB] pt-12 pb-8 px-6">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mb-4 bg-white/10 w-10 h-10 rounded-lg justify-center items-center">
          <ArrowLeft size={20} color="#fff" />
        </TouchableOpacity>
        <Text className="text-3xl font-bold mb-1 text-white">Create Match</Text>
        <Text className="text-blue-100 text-sm">Set up your cricket match</Text>
      </View>
      
      <View className="px-4 -mt-4 mb-20">
        <GlassCard className="mb-4">
          <View className="flex-row items-center mb-3">
            <Users size={20} color="#2563EB" />
            <Text className="font-semibold text-white ml-2">Select Teams</Text>
          </View>
          
          <Text className="text-xs text-[#94A3B8] mb-2">Team 1 (Batting First)</Text>
          {teams.map(team => (
            <TouchableOpacity key={team._id} onPress={()=>setTeam1(team._id)}
              className={`w-full flex-row items-center p-3 rounded-xl mb-2 ${team1===team._id ? 'bg-[#2563EB]' : 'bg-[#1E293B]'}`}>
              <Text className="flex-1 font-semibold text-sm text-white ml-2">{team.teamName}</Text>
            </TouchableOpacity>
          ))}
          
          <Text className="text-center text-[#94A3B8] font-bold my-4">VS</Text>
          
          <Text className="text-xs text-[#94A3B8] mb-2">Team 2 (Bowling First)</Text>
          {teams.map(team => (
            <TouchableOpacity key={team._id} onPress={()=>setTeam2(team._id)} disabled={team1===team._id}
              className={`w-full flex-row items-center p-3 rounded-xl mb-2 ${team2===team._id ? 'bg-[#F97316]' : 'bg-[#1E293B]'} ${team1===team._id ? 'opacity-50' : ''}`}>
              <Text className="flex-1 font-semibold text-sm text-white ml-2">{team.teamName}</Text>
            </TouchableOpacity>
          ))}
        </GlassCard>

        <GlassCard className="mb-6">
          <Text className="font-semibold mb-3 text-white">Match Details</Text>
          <View className="mb-3">
            <View className="flex-row items-center mb-1">
              <MapPin size={16} color="#94A3B8" />
              <Text className="text-xs text-[#94A3B8] ml-1">Venue</Text>
            </View>
            <TextInput value={venue} onChangeText={setVenue} placeholder="e.g. Wankhede Stadium" placeholderTextColor="#64748B"
              className="bg-[#1E293B] rounded-xl px-4 py-3 text-white border border-white/10" />
          </View>
          <View>
            <View className="flex-row items-center mb-1">
              <Trophy size={16} color="#94A3B8" />
              <Text className="text-xs text-[#94A3B8] ml-1">Overs</Text>
            </View>
            <TextInput value={overs} onChangeText={setOvers} keyboardType="numeric"
              className="bg-[#1E293B] rounded-xl px-4 py-3 text-white border border-white/10" />
          </View>
        </GlassCard>

        <TouchableOpacity onPress={handleStartMatch} disabled={!team1||!team2||!venue}
          className={`py-4 rounded-xl items-center ${team1&&team2&&venue ? 'bg-[#2563EB]' : 'bg-[#1E293B]'}`}>
          <Text className={`font-bold ${team1&&team2&&venue ? 'text-white' : 'text-[#94A3B8]'}`}>Start Match</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
