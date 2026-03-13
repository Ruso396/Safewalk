import React, { useEffect, useState } from 'react';
import { View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import SosScreen from '../components/sosScreen';
import ContactsScreen from '../components/contactsScreen';
import InformationScreen from './Information';
import ProfileScreen from './Profile';
import Header from '../components/sosScreen_header';
import BottomNav from '../components/tabBar';
import styles from '../components/styles';

const THEME = {
  primaryDark: '#1E3A8A',
  primaryLight: '#4338CA'
};

export default function HomeScreen() {
  const router = useRouter();
  const [tab, setTab] = useState('sos');
  const [contacts, setContacts] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
          const rawUser = await AsyncStorage.getItem('authUser');
      if (rawUser) {
        setUser(JSON.parse(rawUser));
      }
    })();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem('authToken');
    await AsyncStorage.removeItem('authUser');
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.fullScreen} edges={['top']}>
      <LinearGradient colors={[THEME.primaryDark, THEME.primaryLight]} style={styles.fullScreen}>
        <StatusBar barStyle="light-content" backgroundColor={THEME.primaryDark} />
        <View style={styles.mainContainer}>
          <Header user={user} onLogout={handleLogout} />

          <View style={styles.homeContent}>
            {tab === 'sos' && <SosScreen contacts={contacts} />}

            {tab === 'contacts' && (
              <ContactsScreen
                contacts={contacts}
                setContacts={setContacts}
              />
            )}

            {tab === 'profile' && <ProfileScreen />}

            {tab === 'info' && <InformationScreen />}
          </View>

          <BottomNav tab={tab} setTab={setTab} />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
