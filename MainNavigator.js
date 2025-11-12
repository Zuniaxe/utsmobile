// MainNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

// Import semua screen Anda
import BiodataScreen from './screens/BiodataScreen';
import KontakScreen from './screens/KontakScreen';
import KalkulatorScreen from './screens/KalkulatorScreen';
import CuacaScreen from './screens/CuacaScreen';
import BeritaScreen from './screens/BeritaScreen';

const Tab = createBottomTabNavigator();
const PRIMARY_COLOR = '#007AFF';
const TEXT_SECONDARY = '#6E6E73';
const TEXT_PRIMARY = '#1C1C1E';
const WHITE = '#FFFFFF';

export default function MainNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          // Icon
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Biodata') {
              iconName = focused ? 'person-circle' : 'person-circle-outline';
            } else if (route.name === 'Kontak') {
              iconName = focused ? 'call' : 'call-outline';
            } else if (route.name === 'Kalkulator') {
              iconName = focused ? 'calculator' : 'calculator-outline';
            } else if (route.name === 'Cuaca') {
              iconName = focused ? 'cloudy' : 'cloudy-outline';
            } else if (route.name === 'Berita') {
              iconName = focused ? 'newspaper' : 'newspaper-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          // Warna Tab
          tabBarActiveTintColor: PRIMARY_COLOR, // Biru saat aktif
          tabBarInactiveTintColor: TEXT_SECONDARY, // Abu-abu saat tidak aktif

          // Style Header
          headerStyle: {
            backgroundColor: WHITE,
            shadowOpacity: 0.1, // Shadow tipis di iOS
            elevation: 2, // Shadow tipis di Android
            borderBottomWidth: 0, // Hapus garis batas
          },
          headerTitleStyle: {
            color: TEXT_PRIMARY,
            fontWeight: '600', // Sedikit lebih tebal
            fontSize: 18,
          },
          headerTitleAlign: 'center',

          // Style Tab Bar
          tabBarStyle: {
            backgroundColor: WHITE,
            borderTopWidth: 0, // Hapus garis batas atas
            elevation: 10,
            shadowOpacity: 0.1,
          },
        })}
      >
        <Tab.Screen name="Biodata" component={BiodataScreen} />
        <Tab.Screen name="Kontak" component={KontakScreen} />
        <Tab.Screen name="Kalkulator" component={KalkulatorScreen} />
        <Tab.Screen name="Cuaca" component={CuacaScreen} />
        <Tab.Screen name="Berita" component={BeritaScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
