// screens/KalkulatorScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

// --- Helper Functions (Baru) ---
// Untuk menampilkan simbol 'x' dan '÷' yang cantik
function getOperatorSymbol(op) {
  if (op === '*') return '×';
  if (op === '/') return '÷';
  return op;
}

// Fungsi kalkulasi terpusat
function calculate(first, operator, second) {
  if (operator === '+') return first + second;
  if (operator === '-') return first - second;
  if (operator === '*') return first * second;
  if (operator === '/') return first / second;
  return second;
}
// ------------------------------

export default function KalkulatorScreen() {
  const [displayValue, setDisplayValue] = useState('0');
  const [fullExpression, setFullExpression] = useState(''); // <-- STATE BARU UNTUK RIWAYAT
  const [operator, setOperator] = useState(null);
  const [firstValue, setFirstValue] = useState('');

  const handlePress = (type, value) => {
    // --- 1. LOGIKA INPUT ANGKA ---
    if (type === 'number') {
      // (Bug fix untuk mencegah "5..5")
      if (value === '.' && displayValue.includes('.')) return;

      let newDisplayValue = displayValue === '0' ? String(value) : displayValue + value;

      // (Logika Baru) Jika user baru saja menekan '=', 
      // perhitungan berikutnya akan me-reset riwayat.
      if (fullExpression.includes('=')) {
        setFullExpression('');
        newDisplayValue = String(value);
      }
      
      setDisplayValue(newDisplayValue);
    } 
    
    // --- 2. LOGIKA OPERATOR (+, -, *, /) ---
    else if (type === 'operator') {
      const currentDisplay = parseFloat(displayValue);
      const symbol = getOperatorSymbol(value);

      // (Logika Baru) Menangani perhitungan berantai (misal: 2+2+2)
      if (operator && firstValue !== '') {
        const first = parseFloat(firstValue);
        const result = calculate(first, operator, currentDisplay);
        
        setFirstValue(String(result));
        setDisplayValue('0');
        setOperator(value);
        setFullExpression(`${result} ${symbol} `); // Tampilkan hasil sementara
      } else {
        // Ini adalah operasi pertama
        setFirstValue(displayValue);
        setDisplayValue('0');
        setOperator(value);
        setFullExpression(`${displayValue} ${symbol} `); // Tampilkan angka & operator
      }
    } 
    
    // --- 3. LOGIKA SAMA DENGAN (=) ---
    else if (type === 'equal') {
      if (!operator || firstValue === '') return; // Belum ada operasi

      const first = parseFloat(firstValue);
      const second = parseFloat(displayValue);
      const result = calculate(first, operator, second);

      // (Logika Baru) Tampilkan riwayat lengkap saat di-klik
      setFullExpression(`${firstValue} ${getOperatorSymbol(operator)} ${displayValue} =`);
      setDisplayValue(String(result));
      
      // Reset untuk perhitungan berikutnya
      setOperator(null);
      setFirstValue(''); 
    } 
    
    // --- 4. LOGIKA TOMBOL SPESIAL (C, sq, sqrt) ---
    else if (type === 'special') {
      if (value === 'C') {
        // (Logika Baru) Reset semua state
        setDisplayValue('0');
        setFullExpression(''); 
        setFirstValue('');
        setOperator(null);
      } else if (value === 'sq') {
        const val = parseFloat(displayValue);
        const result = String(val ** 2);
        setDisplayValue(result);
        setFullExpression(`sq(${val})`); // Tampilkan apa yg terjadi
      } else if (value === 'sqrt') {
        const val = parseFloat(displayValue);
        const result = String(Math.sqrt(val));
        setDisplayValue(result);
        setFullExpression(`sqrt(${val})`); // Tampilkan apa yg terjadi
      }
    }
  };

  // Komponen Tombol (Sama seperti sebelumnya)
  const Button = ({ label, type = 'number', value, flex = 1, theme = 'default' }) => {
    let btnStyle = [styles.button, styles.buttonDefault];
    let txtStyle = [styles.buttonText, styles.textDefault];
    
    if (theme === 'operator') {
      btnStyle = [styles.button, styles.buttonOperator];
      txtStyle = [styles.buttonText, styles.textOperator];
    } else if (theme === 'special') {
      btnStyle = [styles.button, styles.buttonSpecial];
      txtStyle = [styles.buttonText, styles.textSpecial];
    }

    return (
      <TouchableOpacity
        style={[btnStyle, { flex }]}
        onPress={() => handlePress(type, value || label)}>
        <Text style={txtStyle}>{label}</Text>
      </TouchableOpacity>
    );
  };

  // --- RENDER UI (Dengan Tampilan Riwayat) ---
  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        {/* (BARU) Teks kecil untuk riwayat/ekspresi */}
        <ScrollView contentContainerStyle={styles.expressionContainer} horizontal>
          <Text style={styles.expressionText}>{fullExpression}</Text>
        </ScrollView>
        {/* Teks besar untuk angka saat ini */}
        <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
          {displayValue}
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        {/* ... (Semua baris tombol tetap sama) ... */}
        <View style={styles.row}>
          <Button label="C" type="special" value="C" theme="special" />
          <Button label="x²" type="special" value="sq" theme="special" />
          <Button label="√" type="special" value="sqrt" theme="special" />
          <Button label="÷" type="operator" value="/" theme="operator" />
        </View>
        <View style={styles.row}>
          <Button label="7" />
          <Button label="8" />
          <Button label="9" />
          <Button label="×" type="operator" value="*" theme="operator" />
        </View>
        <View style={styles.row}>
          <Button label="4" />
          <Button label="5" />
          <Button label="6" />
          <Button label="-" type="operator" value="-" theme="operator" />
        </View>
        <View style={styles.row}>
          <Button label="1" />
          <Button label="2" />
          <Button label="3" />
          <Button label="+" type="operator" value="+" theme="operator" />
        </View>
        <View style={styles.row}>
          <Button label="0" flex={2} />
          <Button label="." type="number" value="." />
          <Button label="=" type="equal" theme="operator" />
        </View>
      </View>
    </View>
  );
}

// --- STYLES (Dengan Style untuk Riwayat) ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F5FF' },
  displayContainer: {
    flex: 2,
    justifyContent: 'flex-end', // Rata bawah
    alignItems: 'flex-end', // Rata kanan
    paddingHorizontal: 30,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  // (BARU) Style untuk teks riwayat
  expressionContainer: {
    minHeight: 30, // Pastikan ada ruang
  },
  expressionText: {
    fontSize: 24, 
    color: '#6E6E73', // Warna abu-abu
  },
  displayText: { 
    fontSize: 72, 
    color: '#1C1C1E',
  },
  buttonContainer: { flex: 3, padding: 10 },
  row: { flexDirection: 'row', flex: 1 },
  button: {
    flex: 1,
    margin: 8,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  buttonText: { fontSize: 32, fontWeight: '500' },
  buttonDefault: { backgroundColor: '#FFFFFF' },
  textDefault: { color: '#1C1C1E' },
  buttonOperator: { backgroundColor: '#007AFF' },
  textOperator: { color: '#FFFFFF' },
  buttonSpecial: { backgroundColor: '#E0E0E0' },
  textSpecial: { color: '#1C1C1E' },
});