// app/index.js
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Sweeper 🧼</Text>
      <Text style={styles.subtitle}>Book cleaning pros fast.</Text>

      <Link href="/login" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Log In</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/book" asChild>
        <TouchableOpacity style={styles.buttonSecondary}>
          <Text style={styles.buttonText}>Book Now</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f8f8f8',
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, marginBottom: 30, color: '#666' },
  button: {
    backgroundColor: '#2E86AB', padding: 12, borderRadius: 8, marginBottom: 10, width: 200, alignItems: 'center',
  },
  buttonSecondary: {
    backgroundColor: '#4CAF50', padding: 12, borderRadius: 8, width: 200, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
