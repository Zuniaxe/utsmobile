// screens/KontakScreen.js
import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Data statis (URL SUDAH DIPERBAIKI)
const STATIC_KONTAK = [
  { id: '1', nama: 'Budi Santoso', telp: '081234567890', img: 'https://i.pravatar.cc/150?img=1' },
  { id: '2', nama: 'Citra Lestari', telp: '081234567891', img: 'https://i.pravatar.cc/150?img=2' },
  { id: '3', nama: 'Agus Wijaya', telp: '081234567892', img: 'https://i.pravatar.cc/150?img=3' },
  { id: '4', nama: 'Dewi Anggraini', telp: '081234567893', img: 'https://i.pravatar.cc/150?img=4' },
  { id: '5', nama: 'Eko Prasetyo', telp: '081234567894', img: 'https://i.pravatar.cc/150?img=5' },
  { id: '6', nama: 'Fajar Nugroho', telp: '081234567895', img: 'https://i.pravatar.cc/150?img=6' },
  { id: '7', nama: 'Gita Permata', telp: '081234567896', img: 'https://i.pravatar.cc/150?img=7' },
  { id: '8', nama: 'Hadi Kurniawan', telp: '081234567897', img: 'https://i.pravatar.cc/150?img=8' },
  { id: '9', nama: 'Indah Cahyani', telp: '081234567898', img: 'https://i.pravatar.cc/150?img=9' },
  { id: '10', nama: 'Joko Susilo', telp: '081234567899', img: 'https://i.pravatar.cc/150?img=10' },
  { id: '11', nama: 'Kurnia Sari', telp: '081234567810', img: 'https://i.pravatar.cc/150?img=11' },
  { id: '12', nama: 'Lia Marlina', telp: '081234567811', img: 'https://i.pravatar.cc/150?img=12' },
  { id: '13', nama: 'Mega Wati', telp: '081234567812', img: 'https://i.pravatar.cc/150?img=13' },
  { id: '14', nama: 'Nina Kirana', telp: '081234567813', img: 'https://i.pravatar.cc/150?img=14' },
  { id: '15', nama: 'Opik Hidayat', telp: '081234567814', img: 'https://i.pravatar.cc/150?img=15' },
];

const KontakItem = ({ nama, telp, imageUri }) => (
  <View style={styles.itemContainer}>
    <Image source={{ uri: imageUri }} style={styles.circleImage} />
    <View style={styles.textContainer}>
      <Text style={styles.nama}>{nama}</Text>
      <Text style={styles.telp}>{telp}</Text>
    </View>
    <Ionicons name="chevron-forward-outline" size={20} color="#E0E0E0" />
  </View>
);

export default function KontakScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={STATIC_KONTAK}
        renderItem={({ item }) => (
          <KontakItem nama={item.nama} telp={item.telp} imageUri={item.img} />
        )}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  itemContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  circleImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
  },
  textContainer: { flex: 1 },
  nama: { 
    fontSize: 17, 
    fontWeight: '500', 
    color: '#1C1C1E',
    marginBottom: 2,
  },
  telp: { 
    fontSize: 14, 
    color: '#6E6E73'
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F5FF',
    marginLeft: 86,
  }
});
