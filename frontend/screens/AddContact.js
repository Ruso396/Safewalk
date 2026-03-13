import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import api from '../services/api';
import styles from '../components/styles';

export default function AddContactScreen() {
  const router = useRouter();
  const [contactName, setContactName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!contactName.trim() || !contactNumber.trim()) {
      Alert.alert('Missing fields', 'Please enter contact name and number.');
      return;
    }

    try {
      setLoading(true);
      const payload = {
        contact_name: contactName.trim(),
        contact_number: contactNumber.trim()
      };
      console.log('[AddContact] Sending payload:', payload);
      
      const response = await api.post('/contacts/add', payload);
      console.log('[AddContact] Success response:', response.data);

      Alert.alert('Success', 'Contact added successfully.', [
        {
          text: 'OK',
          onPress: () => router.replace('/contacts')
        }
      ]);
    } catch (err) {
      console.error('[AddContact] Error:', {
        status: err.response?.status,
        message: err.response?.data?.message,
        fullError: err.message
      });
      const status = err.response?.status;
      const msg =
        err.response?.data?.message ||
        (status === 400 ? 'This contact number is already added.' : 'Failed to add contact. Please try again.');
      Alert.alert(status === 400 ? 'Duplicate' : 'Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { padding: 16 }]}>
      <Text style={[styles.cardTitle, { marginBottom: 16 }]}>Add Contact</Text>

      <TextInput
        style={styles.input}
        placeholder="Contact Name"
        placeholderTextColor="#999"
        value={contactName}
        onChangeText={setContactName}
      />
      <TextInput
        style={styles.input}
        placeholder="Contact Number"
        placeholderTextColor="#999"
        keyboardType="phone-pad"
        value={contactNumber}
        onChangeText={setContactNumber}
      />

      <TouchableOpacity style={styles.addBtn} onPress={handleAdd} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.addBtnText}>Save</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

