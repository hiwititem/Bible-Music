import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const BibleVerseCard = ({ verse, text, translation }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.reference}>{verse}</Text>
        <Text style={styles.translation}>{translation}</Text>
      </View>
      <Text style={styles.text}>{text}</Text>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.button}>
          <Icon name="favorite-border" size={20} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Icon name="share" size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
};