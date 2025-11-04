import React, {useState} from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [age, setAge] = useState<string>('');
  const isNumber = /^[0-9]+$/.test(age);
  const ageAsNumber = isNumber ? Number(age) : 0;
  const heartRateLower: number = isNumber ? (220 - ageAsNumber) * 0.65 : 0;
  const heartRateUpper:  number = isNumber ? (220 - ageAsNumber) * 0.85 : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text style={styles.text}>
        Enter your age:
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Age"
        keyboardType="text-pad"
        value={age}
        onChangeText={setAge}
      />
      <Text style={styles.text}>
        Lower limit: {heartRateLower.toFixed(2)} bpm

      </Text>
      <Text style={styles.text}>
        Upper limit: {heartRateUpper.toFixed(2)} bpm
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingTop: 48,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 32,
    marginBottom: 16,
  },
  input: {
    height: 40,
    width: 80,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 8,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 6,
  },
});
