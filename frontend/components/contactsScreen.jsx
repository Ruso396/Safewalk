import { useEffect, useState } from "react";
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./styles";
import api from "../services/api";

const theme = {
  text: '#111827',
  textSecondary: '#6B7280',
};

export default function ContactsScreen({ contacts, setContacts }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(true);

  // Load contacts from backend on mount
  const loadContactsFromBackend = async () => {
    try {
      setLoading(true);
      const res = await api.get('/contacts');
      const list = (res.data.data || []).map((c) => ({
        id: String(c.id),
        name: c.contact_name,
        phone: c.contact_number,
        primary: false
      }));
      setContacts(list);
    } catch (err) {
      console.log('Failed to load contacts', err?.response?.data || err.message);
      Alert.alert('Error', 'Failed to load contacts from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContactsFromBackend();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addContact = async () => {
    if (!name.trim() || !phone.trim()) {
      return Alert.alert('Missing info', 'Enter both name and phone.');
    }
    if (!/^\+?[0-9]{7,15}$/.test(phone.trim())) {
      return Alert.alert('Invalid number', 'Enter a valid phone number.');
    }
    if (contacts.length >= 5) {
      return Alert.alert('Limit reached', 'You can save up to 5 contacts.');
    }

    try {
      await api.post('/contacts/add', {
        contact_name: name.trim(),
        contact_number: phone.trim()
      });

      setName('');
      setPhone('');
      Alert.alert('Success', 'Contact saved to server.');
      // Reload from backend so SOS & list stay in sync with MySQL
      loadContactsFromBackend();
    } catch (err) {
      const status = err?.response?.status;
      const msg =
        err?.response?.data?.message ||
        (status === 400 ? 'This contact number is already added.' : 'Failed to save contact. Please try again.');
      Alert.alert(status === 400 ? 'Duplicate' : 'Error', msg);
    }
  };

  const confirmDelete = (id) => {
    Alert.alert(
      'Delete contact',
      'Are you sure you want to delete this contact?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(`/contacts/${id}`);
              await loadContactsFromBackend();
            } catch (err) {
              const msg = err?.response?.data?.message || 'Failed to delete contact.';
              Alert.alert('Error', msg);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.screen}>
      {/* Add contact form – no container box */}
      <View style={styles.contactSection}>
        <Text style={styles.contactSectionTitle}>Add Emergency Contact</Text>
        <Text style={styles.contactSectionSubtitle}>Add up to 5 trusted people who will receive your SOS alerts.</Text>
        <View style={styles.formRow}>
          <TextInput
            placeholder="Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />
          <TextInput
            placeholder="Phone (+91...)"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addContact}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Contacts list – clean list, no card */}
      <View style={styles.contactSection}>
        <View style={styles.contactsHeaderRow}>
          <Ionicons name="people-circle-outline" size={22} color="#000000" />
          <Text style={styles.contactSectionTitle}>Your contacts</Text>
        </View>
        {loading ? (
          <Text style={styles.contactSectionSubtitle}>Loading contacts…</Text>
        ) : contacts.length === 0 ? (
          <Text style={styles.contactSectionWarn}>No contacts yet. Add at least one trusted contact.</Text>
        ) : (
          <FlatList
            data={contacts}
            keyExtractor={(item) => item.id}
            style={styles.contactsList}
            contentContainerStyle={styles.contactsListContent}
            renderItem={({ item }) => (
              <View style={styles.contactListItem}>
                <View>
                  <Text style={styles.contactNameLight}>{item.name}</Text>
                  <Text style={styles.contactPhoneLight}>{item.phone}</Text>
                </View>
                <TouchableOpacity
                  style={styles.contactDeleteBtn}
                  onPress={() => confirmDelete(item.id)}
                >
                  <Ionicons name="trash-outline" size={18} color="#DC2626" />
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}
