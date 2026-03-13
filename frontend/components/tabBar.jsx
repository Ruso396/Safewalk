import React, { useEffect, useRef } from "react";
import { Text, TouchableOpacity, View, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import styles from "./styles";

const PRIMARY = "#1E3A8A";
const SECONDARY = "#6B7280";
const DANGER = "#DC2626";

export default function BottomNav({ tab, setTab }) {
  const items = [
    { key: "sos", label: "SOS", icon: "alert-circle", isSos: true },
    { key: "contacts", label: "Contacts", icon: "people-outline", isSos: false },
    { key: "info", label: "Info", icon: "information-circle-outline", isSos: false },
    { key: "profile", label: "Profile", icon: "person-circle-outline", isSos: false },
  ];

  const scaleAnims = useRef(items.map(() => new Animated.Value(1))).current;

  useEffect(() => {
    items.forEach((it, i) => {
      const active = tab === it.key;
      Animated.spring(scaleAnims[i], {
        toValue: active ? 1.05 : 1,
        useNativeDriver: true,
        speed: 24,
        bounciness: 8,
      }).start();
    });
  }, [tab]);

  return (
    <SafeAreaView edges={["bottom"]} style={styles.bottomNavWrapper}>
      <View style={styles.tabbar}>
        {items.map((it, i) => {
          const active = tab === it.key;
          const iconColor = it.isSos
            ? active
              ? DANGER
              : SECONDARY
            : active
              ? PRIMARY
              : SECONDARY;
          const iconSize = it.isSos ? 26 : 24;

          if (it.isSos) {
            return (
              <TouchableOpacity
                key={it.key}
                style={[styles.tabItem, styles.tabItemSos]}
                onPress={() => setTab(it.key)}
                activeOpacity={0.85}
              >
                <Animated.View
                  style={[
                    styles.tabItemSosInner,
                    active && styles.tabItemSosActive,
                    { transform: [{ scale: scaleAnims[i] }] },
                  ]}
                >
                  <Ionicons name={it.icon} size={iconSize} color={iconColor} />
                </Animated.View>
                <Text
                  style={[styles.tabIconLabelGap, styles.tabLabelSos, active && styles.tabLabelSosActive]}
                >
                  {it.label}
                </Text>
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={it.key}
              style={styles.tabItem}
              onPress={() => setTab(it.key)}
              activeOpacity={0.7}
            >
              <Animated.View
                style={[
                  styles.tabItemInner,
                  active && styles.tabItemInnerActive,
                  { transform: [{ scale: scaleAnims[i] }] },
                ]}
              >
                <Ionicons name={it.icon} size={iconSize} color={iconColor} />
              </Animated.View>
              <Text
                style={[styles.tabIconLabelGap, styles.tabLabel, active && styles.tabLabelActive]}
              >
                {it.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
