// screens/BiodataScreen.js
import React, { useState } from 'react';
import { View, Text, Image, TextInput, Button, StyleSheet, ScrollView, Platform, TouchableOpacity } from 'react-native';
import PickerSelect from 'react-native-picker-select';
import RadioGroup from 'react-native-radio-buttons-group';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

// (PERBAIKAN) Definisikan data radio button di luar, karena datanya tidak berubah
const radioButtonsData = [
  { id: '1', label: 'Laki-laki', value: 'L', color: '#007AFF' },
  { id: '2', label: 'Perempuan', value: 'P', color: '#007AFF' }
];

export default function BiodataScreen() {
  const [nama, setNama] = useState('');
  const [jurusan, setJurusan] = useState(null);
  
  // (PERBAIKAN) State-nya BUKAN array, tapi HANYA ID yang terpilih
  const [selectedRadioId, setSelectedRadioId] = useState(); 

  const [tanggalLahir, setTanggalLahir] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || tanggalLahir;
    setShowDatePicker(Platform.OS === 'ios');
    setTanggalLahir(currentDate);
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Image 
          source={require('../assets/foto-dika.jpg')}
          style={styles.profileImage} 
        />
        <Text style={styles.nama}>Dika Juniar</Text>
        <Text style={styles.nim}>152022209</Text>
      </View>
      
      <Text style={styles.label}>Nama Lengkap:</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan nama Anda"
        placeholderTextColor="#999"
        value={nama}
        onChangeText={setNama}
      />

      <Text style={styles.label}>Jurusan:</Text>
      <View style={styles.pickerContainer}>
        <PickerSelect
          onValueChange={(value) => setJurusan(value)}
          placeholder={{ label: "Pilih Jurusan...", value: null, color: '#999' }}
          items={[
            { label: 'Informatika', value: 'IF' },
            { label: 'Industri', value: 'TI' },
            { label: 'Mesin', value: 'MS' },
          ]}
          style={pickerSelectStyles}
          Icon={() => <Ionicons name="chevron-down" size={24} color="#6E6E73" />}
        />
      </View>

      <Text style={styles.label}>Jenis Kelamin:</Text>
      {/* (PERBAIKAN) Passing datanya sudah benar sekarang */}
      <RadioGroup
        radioButtons={radioButtonsData}
        onPress={setSelectedRadioId}
        selectedId={selectedRadioId}
        layout="row"
        containerStyle={{ justifyContent: 'flex-start' }}
      />

      <Text style={styles.label}>Tanggal Lahir:</Text>
      <TouchableOpacity 
        onPress={() => setShowDatePicker(true)} 
        style={styles.datePickerButton}
      >
        <Ionicons name="calendar-outline" size={20} color="#007AFF" />
        <Text style={styles.datePickerText}>
          {tanggalLahir.toLocaleDateString('id-ID')}
        </Text>
      </TouchableOpacity>
      
      {showDatePicker && (
        <DateTimePicker
          value={tanggalLahir}
          mode="date"
          display="default"
          onChange={onChangeDate}
        />
      )}

    </ScrollView>
  );
}

// (STYLES TETAP SAMA)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  contentContainer: { padding: 20 },
  header: { alignItems: 'center', marginBottom: 24 },
  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  nama: { fontSize: 24, fontWeight: '600', color: '#1C1C1E', marginBottom: 4 },
  nim: { fontSize: 16, color: '#6E6E73' },
  label: { fontSize: 16, marginTop: 16, marginBottom: 8, fontWeight: '500', color: '#1C1C1E' },
  input: {
    backgroundColor: '#F0F5FF',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    color: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  pickerContainer: {
    backgroundColor: '#F0F5FF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F5FF',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  datePickerText: {
    fontSize: 16,
    color: '#007AFF',
    marginLeft: 10,
  }
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    color: '#1C1C1E',
  },
  inputAndroid: {
    fontSize: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    color: '#1C1C1E',
  },
  iconContainer: {
    top: 12,
    right: 15,
  },
});