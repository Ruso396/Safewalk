import { useEffect, useState } from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";

export default function Index() {
  const [checking, setChecking] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    let isMounted = true; // prevent memory leak

    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem("authToken");

        // update state only if component still mounted
        if (isMounted) {
          setIsLoggedIn(!!token);
        }
      } catch (error) {
        if (isMounted) {
          setIsLoggedIn(false);
        }
      } finally {
        if (isMounted) {
          setChecking(false);
        }
      }
    };

    checkAuth();

    return () => {
      // cleanup
      isMounted = false;
    };
  }, []);

  if (checking) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#1E3A8A" />
      </View>
    );
  }

  return isLoggedIn ? (
    <Redirect href="/home" />
  ) : (
    <Redirect href="/login" />
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
});
