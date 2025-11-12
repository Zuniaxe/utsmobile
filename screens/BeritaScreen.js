// screens/BeritaScreen.js
import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

// Data statis (URL SUDAH DIPERBAIKI)
const STATIC_BERITA = [
  { id: '1', judul: 'Teknologi AI Terbaru Diluncurkan Minggu Ini', kategori: 'Teknologi', img: 'https://picsum.photos/seed/tech1/300/200' },
  { id: '2', judul: 'Tips Belajar Mobile Development untuk Pemula Web', kategori: 'Edukasi', img: 'https://picsum.photos/seed/tech2/300/200' },
  { id: '3', judul: 'Pasar Saham Global Mengalami Kenaikan', kategori: 'Ekonomi', img: 'https://picsum.photos/seed/eco1/300/200' },
  { id: '4', judul: 'Resep Makanan Sehat dan Mudah Dibuat di Rumah', kategori: 'Gaya Hidup', img: 'https://picsum.photos/seed/food1/300/200' },
  { id: '5', judul: 'Film Baru Pecahkan Rekor Box Office Minggu Ini', kategori: 'Hiburan', img: 'https://picsum.photos/seed/movie1/300/200' },
];

const BeritaItem = ({ item }) => (
  <TouchableOpacity style={styles.itemContainer}>
    <Image source={{ uri: item.img }} style={styles.itemImage} />
    <View style={styles.textContainer}>
      <Text style={styles.itemKategori}>{item.kategori.toUpperCase()}</Text>
      <Text style={styles.itemJudul}>{item.judul}</Text>
    </View>
  </TouchableOpacity>
);

export default function BeritaScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={STATIC_BERITA}
        renderItem={BeritaItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingVertical: 16, paddingHorizontal: 16 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F5FF' },
  itemContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  itemImage: {
    width: '100%',
    height: 160,
  },
  textContainer: {
    padding: 14,
  },
  itemKategori: {
    fontSize: 12,
    color: '#007AFF',
    marginBottom: 4,
    fontWeight: '700',
  },
  itemJudul: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1C1C1E',
    lineHeight: 22,
  },
});
