// App.js
import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, StatusBar } from 'react-native';
import MainNavigator from './MainNavigator'; // Import navigasi kita

// (a) Komponen Splash Screen
function SplashScreen() {
  return (
    // Menggunakan warna biru primer sebagai latar
    <View style={styles.splashContainer}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.splashTitle}>Project Mobile</Text>
      
      <Image
        source={require('./assets/foto-dika.jpg')}
        style={styles.profileImage}
      />
      <Text style={styles.splashText}>NIM: 152022209</Text>
      <Text style={styles.splashText}>Nama: Dika Juniar</Text>
      
      <ActivityIndicator size="large" color="#FFFFFF" style={{ marginTop: 20 }} />
    </View>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 5000); // Tetap 5 detik
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return <MainNavigator />;
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#007AFF', // Warna Biru Primer
  },
  splashTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 24,
  },
  profileImage: {
    width: 120, // Foto dibuat sedikit lebih besar
    height: 120,
    borderRadius: 60, // Setengah dari width/height
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#FFFFFF', // Frame putih
  },
  splashText: {
    fontSize: 18,
    color: '#FFFFFF',
    lineHeight: 24, // Memberi jarak antar baris
  },
});
