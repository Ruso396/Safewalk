import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, DeviceEventEmitter } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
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
          <LinearGradient
            colors={["#f51414", "#dc1111"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.globalHeaderAvatarFallback}
          >
            <Text style={styles.globalHeaderAvatarText}>{initials}</Text>
          </LinearGradient>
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
