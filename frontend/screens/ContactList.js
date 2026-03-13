import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import api from "../services/api";
import styles from "../components/styles";

export default function ContactListScreen() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadContacts = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      console.log('[ContactList] Fetching contacts...');
      const res = await api.get("/contacts");
      console.log('[ContactList] API response:', res.data);

      const contactsData = res.data?.data || [];
      console.log('[ContactList] Contacts data:', contactsData);

      const list = contactsData.map((c) => ({
        id: String(c.id),
        name: c.contact_name,
        phone: c.contact_number,
      }));

      console.log('[ContactList] Mapped list:', list);
      setContacts(list);
    } catch (err) {
      console.error('[ContactList] Failed to load contacts:', {
        status: err.response?.status,
        message: err.response?.data?.message,
        error: err.message
      });
      setContacts([]);
    } finally {
      if (isRefresh) setRefreshing(false);
      else setLoading(false);
    }
  };

  // 🔥 KEY FIX: screen focus aagumbothu auto reload
  useFocusEffect(
    useCallback(() => {
      loadContacts(false);
    }, [])
  );

  const confirmDelete = (id) => {
    Alert.alert(
      "Delete contact",
      "Are you sure you want to delete this contact?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              console.log('[ContactList] Deleting contact:', id);
              const response = await api.delete(`/contacts/${id}`);
              console.log('[ContactList] Delete response:', response.data);
              await loadContacts(true); // instant refresh
            } catch (err) {
              console.error('[ContactList] Delete error:', {
                status: err.response?.status,
                message: err.response?.data?.message,
                error: err.message
              });
              const msg =
                err?.response?.data?.message ||
                "Failed to delete contact.";
              Alert.alert("Error", msg);
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#1E3A8A" />
      </View>
    );
  }
 
  return (
    <View style={[styles.container, { padding: 16 }]}>
      <Text style={[styles.cardTitle, { marginBottom: 12 }]}>
        My Contacts
      </Text>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadContacts(true)}
          />
        }
        renderItem={({ item }) => (
          <View style={styles.contactListItemStandalone}>
            <View>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactPhone}>{item.phone}</Text>
            </View>

            <TouchableOpacity
              style={styles.contactDeleteBtn}
              onPress={() => confirmDelete(item.id)}
            >
              <Ionicons name="trash-outline" size={20} color="#DC2626" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.warnText}>
            No contacts found. Add one from Home.
          </Text>
        }
      />
    </View>
  );
}
