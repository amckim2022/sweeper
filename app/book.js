// app/book.js
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

export default function Book() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book a Cleaner</Text>
      <TextInput placeholder="Your Location" style={styles.input} />
      <TextInput placeholder="Date & Time" style={styles.input} />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Confirm Booking</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 6, marginBottom: 15,
  },
  button: {
    backgroundColor: '#4CAF50', padding: 12, borderRadius: 6, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
