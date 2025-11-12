// screens/CuacaScreen.js
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import LottieView from 'lottie-react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CuacaScreen() {
  const cuaca = {
    lokasi: "Bandung, ID",
    suhu: "28°",
    kondisi: "Cerah Berawan",
    kelembapan: "70%",
    angin: "10 km/j",
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.lokasi}>{cuaca.lokasi}</Text>
      
      <LottieView
        source={require('../assets/weather.json')}
        autoPlay
        loop
        style={styles.animation}
      />
      
      <Text style={styles.suhu}>{cuaca.suhu}</Text>
      <Text style={styles.kondisi}>{cuaca.kondisi}</Text>

      <View style={styles.detailContainer}>
        <View style={styles.detailBox}>
          <Ionicons name="water-outline" size={30} color="#FFFFFF" />
          <Text style={styles.detailLabel}>Kelembapan</Text>
          <Text style={styles.detailValue}>{cuaca.kelembapan}</Text>
        </View>
        <View style={styles.detailBox}>
          <Ionicons name="leaf-outline" size={30} color="#FFFFFF" />
          <Text style={styles.detailLabel}>Angin</Text>
          <Text style={styles.detailValue}>{cuaca.angin}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 40,
    backgroundColor: '#87CEEB',
  },
  lokasi: { fontSize: 26, fontWeight: '500', color: 'white', marginBottom: 10 },
  animation: { width: 250, height: 250 },
  suhu: { fontSize: 90, fontWeight: '200', color: 'white' },
  kondisi: { fontSize: 22, color: 'white', fontStyle: 'italic', marginTop: -10 },
  detailContainer: {
    flexDirection: 'row',
    marginTop: 50,
    width: '90%',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 20,
    padding: 24,
  },
  detailBox: { alignItems: 'center' },
  detailLabel: { fontSize: 14, color: 'white', marginTop: 5, opacity: 0.9 },
  detailValue: { fontSize: 18, fontWeight: '600', color: 'white' },
});
