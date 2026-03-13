import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, DeviceEventEmitter } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./styles";
import { API_ORIGIN } from "../config/api";

export default function Header({ user, onLogout }) {
  const [currentUser, setCurrentUser] = useState(user);

  useEffect(() => {
    setCurrentUser(user);
  }, [user]);

  useEffect(() => {
    const sub = DeviceEventEmitter.addListener(
      "userProfileUpdated",
      (updatedUser) => {
        setCurrentUser(updatedUser);
      }
    );

    return () => sub.remove();
  }, []);

  const profileUri =
    currentUser && currentUser.profile_photo
      ? currentUser.profile_photo.startsWith("http")
        ? currentUser.profile_photo
        : `${API_ORIGIN}${currentUser.profile_photo}`
      : null;

  const initials =
    currentUser && currentUser.name
      ? currentUser.name
          .split(" ")
          .map((p) => p[0])
          .join("")
          .toUpperCase()
      : "SW";

  return (
    <View style={styles.globalHeader}>
      <View style={styles.globalHeaderLeft}>
        {profileUri ? (
          <Image source={{ uri: profileUri }} style={styles.globalHeaderAvatar} />
        ) : (
          <View style={styles.globalHeaderAvatarFallback}>
            <Text style={styles.globalHeaderAvatarText}>{initials}</Text>
          </View>
        )}
        <View style={styles.globalHeaderTextWrap}>
          <Text style={styles.globalHeaderWelcome}>Welcome,</Text>
          <Text style={styles.globalHeaderName}>{currentUser?.name || "SafeWalk user"}</Text>
        </View>
      </View>

      {onLogout && (
        <TouchableOpacity onPress={onLogout} style={styles.globalHeaderLogoutBtn}>
          <Ionicons name="log-out-outline" size={22} color="#f51414" />
        </TouchableOpacity>
      )}
    </View>
  );
}
