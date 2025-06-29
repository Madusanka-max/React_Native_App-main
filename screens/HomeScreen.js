import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import CustomButton from '../components/CustomButton';

export default function HomeScreen({ navigation }) {
  return (
    <LinearGradient
      colors={['#10131a', '#181c25', '#23263a']}
      style={styles.background}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Welcome to the App!</Text>
        
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: 'rgba(24,28,37,0.85)',
    padding: 28,
    borderRadius: 24,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    shadowColor: '#00ffe7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(0,255,231,0.08)',
    marginBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#00ffe7',
    textAlign: 'center',
    marginBottom: 14,
    textShadowColor: '#00ffe7',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
    letterSpacing: 1.5,
  },
  subtitle: {
    textAlign: 'center',
    color: '#e0e6f0',
    marginBottom: 28,
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  button: {
    backgroundColor: '#00ffe7',
    borderRadius: 999,
    shadowColor: '#00ffe7',
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
});
