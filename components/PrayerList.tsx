import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { Search } from 'lucide-react-native';
import { prayers, Prayer } from '../data/prayers';

interface PrayerListProps {
  onSelectPrayer: (prayer: Prayer) => void;
}

export default function PrayerList({ onSelectPrayer }: PrayerListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredPrayers = prayers.filter(prayer =>
    prayer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderPrayerItem = ({ item }: { item: Prayer }) => (
    <TouchableOpacity
      className="bg-white mx-4 mb-3 p-4 rounded-xl shadow-sm border border-tertiary/20"
      onPress={() => onSelectPrayer(item)}
      activeOpacity={0.7}
    >
      <Text className="text-lg font-semibold text-gray-800 mb-1">
        {item.name}
      </Text>
      <Text className="text-sm text-gray-500">
        Ketuk untuk membaca doa
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-accent">
      <View className="flex-1">
        {/* Header */}
        <View className="bg-primary px-4 py-6 pb-8">
          <Text className="text-2xl font-bold text-white text-center mb-4">
            BukuDoa 17
          </Text>
          
          {/* Search Bar */}
          <View className="bg-white rounded-full px-4 py-3 flex-row items-center shadow-sm">
            <Search size={20} color="#0ABAB5" />
            <TextInput
              className="flex-1 ml-3 text-gray-700 text-base"
              placeholder="Cari Doa..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Prayer List */}
        <View className="flex-1 pt-4">
          <FlatList
            data={filteredPrayers}
            renderItem={renderPrayerItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}