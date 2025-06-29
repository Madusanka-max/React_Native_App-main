import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CustomButton({ title, onPress, styleOverride = {} }) {
  return (
    <TouchableOpacity style={[styles.button, styleOverride]} onPress={onPress} activeOpacity={0.85}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#00ffe7',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 999,
    marginBottom: 8,
    shadowColor: '#00ffe7',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonText: {
    color: '#181c25',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
    letterSpacing: 1,
    textShadowColor: '#00ffe7',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
});
