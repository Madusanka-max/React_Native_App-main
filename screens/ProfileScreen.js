import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import CustomButton from '../components/CustomButton';

export default function ProfileScreen({ navigation }) {
  return (
    <LinearGradient
      colors={['#10131a', '#181c25', '#23263a']}
      style={styles.background}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.card}>
        <Text style={styles.title}>User Profile</Text>

        <View style={styles.details}>
          <Text style={styles.text}>
            👤 Name: <Text style={styles.bold}>Isuru Madusanka</Text>
          </Text>
          <Text style={styles.text}>
            📧 Email: <Text style={styles.bold}>Isuru1234@gamil.com</Text>
          </Text>
        </View>

        <CustomButton
          title="Edit Profile"
          onPress={() => alert("Edit Profile clicked!")}
          styleOverride={styles.editButton}
        />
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
    fontSize: 26,
    fontWeight: 'bold',
    color: '#00ffe7',
    textAlign: 'center',
    marginBottom: 16,
    textShadowColor: '#00ffe7',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    letterSpacing: 1.2,
  },
  details: {
    marginBottom: 24,
    width: '100%',
  },
  text: {
    fontSize: 18,
    color: '#e0e6f0',
    marginBottom: 10,
    textAlign: 'left',
  },
  bold: {
    fontWeight: '600',
    color: '#00ffe7',
  },
  editButton: {
    backgroundColor: '#00ffe7',
    marginBottom: 14,
    borderRadius: 999,
    shadowColor: '#00ffe7',
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  backButton: {
    backgroundColor: 'transparent',
    borderColor: '#00ffe7',
    borderWidth: 1.5,
    paddingVertical: 12,
    borderRadius: 10,
    width: '100%',
    marginTop: 4,
  },
  backButtonText: {
    color: '#00ffe7',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
    letterSpacing: 1,
  },
});
