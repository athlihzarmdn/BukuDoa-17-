import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { ArrowLeft, ChevronRight } from 'lucide-react-native';
import { Prayer } from '../data/prayers';

interface PrayerDetailProps {
  prayer: Prayer;
  onBack: () => void;
  onNextPrayer: () => void;
  hasNextPrayer: boolean;
}

export default function PrayerDetail({ 
  prayer, 
  onBack, 
  onNextPrayer, 
  hasNextPrayer 
}: PrayerDetailProps) {
  return (
    <SafeAreaView className="flex-1 bg-accent">
      <View className="flex-1">
        {/* Header */}
        <View className="bg-primary px-4 py-4 flex-row items-center">
          <TouchableOpacity 
            onPress={onBack}
            className="mr-3 p-2"
            activeOpacity={0.7}
          >
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-white flex-1 text-center mr-10">
            {prayer.name}
          </Text>
        </View>

        {/* Content */}
        <ScrollView className="flex-1 px-4 py-6">
          <View className="bg-white rounded-xl p-6 shadow-sm border border-tertiary/20">
            {/* Prayer Name */}
            <Text className="text-2xl font-bold text-primary text-center mb-6">
              {prayer.name}
            </Text>

            {/* Arabic Text */}
            <View className="bg-secondary/10 rounded-lg p-4 mb-6">
              <Text className="text-xl text-gray-800 text-right leading-8 font-medium">
                {prayer.arabic}
              </Text>
            </View>

            {/* Translation */}
            <View className="mb-6">
              <Text className="text-sm font-semibold text-primary mb-2">
                LAFADZ:
              </Text>
              <Text className="text-base text-gray-700 italic leading-6">
                {prayer.translation}
              </Text>
            </View>

            {/* Meaning */}
            <View className="mb-6">
              <Text className="text-sm font-semibold text-primary mb-2">
                ARTI:
              </Text>
              <Text className="text-base text-gray-700 leading-6">
                {prayer.meaning}
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Next Prayer Button */}
        {hasNextPrayer && (
          <View className="px-4 pb-6 pt-2">
            <TouchableOpacity
              className="bg-primary rounded-full py-4 px-6 flex-row items-center justify-center shadow-lg"
              onPress={onNextPrayer}
              activeOpacity={0.8}
            >
              <Text className="text-white text-lg font-semibold mr-2">
                Doa Selanjutnya
              </Text>
              <ChevronRight size={20} color="white" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}