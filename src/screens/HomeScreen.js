import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import BibleVerseCard from '../components/BibleVerseCard';
import SongCard from '../components/SongCard';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Daily Devotional</Text>
      
      {/* Daily Verse */}
      <BibleVerseCard 
        verse="John 3:16"
        text="For God so loved the world..."
        translation="NIV"
      />
      
      {/* Recommended Songs */}
      <Text style={styles.sectionTitle}>Recommended Gospel Songs</Text>
      <SongCard 
        title="Amazing Grace"
        artist="Chris Tomlin"
        duration="4:32"
      />
    </ScrollView>
  );
};