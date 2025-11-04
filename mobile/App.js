import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, FlatList, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const BASE_URL = 'https://agentic-b7f82585.vercel.app';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [email, setEmail] = useState('admin@demo.com');
  const [password, setPassword] = useState('admin1234');
  const [loggedIn, setLoggedIn] = useState(false);

  async function loadCourses() {
    const res = await fetch(`${BASE_URL}/api/courses`);
    const data = await res.json();
    setCourses(data.courses || []);
  }

  async function login() {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password })
    });
    if (res.ok) setLoggedIn(true);
  }

  useEffect(() => { loadCourses(); }, []);

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <StatusBar style="auto" />
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Agentic Learning</Text>
      <Text style={{ color: '#6b7280' }}>Browse courses</Text>

      <View style={{ marginVertical: 16 }}>
        <FlatList
          data={courses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12, marginBottom: 12 }}>
              <Text style={{ fontWeight: '600' }}>{item.title}</Text>
              <Text style={{ color: '#6b7280' }}>${item.price}</Text>
              <Text>{item.description}</Text>
            </View>
          )}
        />
      </View>

      {!loggedIn && (
        <View style={{ borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 12 }}>
          <Text style={{ fontWeight: '600', marginBottom: 8 }}>Login (demo)</Text>
          <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{ borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 8, marginBottom: 8 }} />
          <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} style={{ borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 8, marginBottom: 8 }} />
          <Button title="Login" onPress={login} />
        </View>
      )}
    </SafeAreaView>
  );
}
