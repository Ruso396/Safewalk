import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from '../components/styles';

export default function InformationScreen() {

  const faqs = [
    {
      q: 'How does SOS work?',
      a: 'Press SOS button or shake device. App instantly sends your live GPS location with alert message to all saved emergency contacts via SMS and WhatsApp.'
    },
    {
      q: 'How many emergency contacts can I add?',
      a: 'You can add up to 5 trusted emergency contacts.'
    },
    {
      q: 'Do I need internet for SOS?',
      a: 'SMS works without internet. WhatsApp needs internet. Location requires GPS enabled.'
    },
    {
      q: 'How accurate is location?',
      a: 'High-accuracy GPS is used. Accuracy depends on signal strength and environment.'
    },
    {
      q: 'Can I edit contacts?',
      a: 'Yes. Add or delete contacts anytime from Contacts screen.'
    },
    {
      q: 'Is my data secure?',
      a: 'Yes. Data is encrypted and shared only during SOS alerts.'
    }
  ];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.infoScrollContent}
    >

      {/* ABOUT */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>About SafeWalk</Text>
        <Text style={styles.infoParagraph}>
          SafeWalk is a personal safety application designed to keep you protected anytime, anywhere.
          With instant SOS alerts, live GPS tracking, and emergency contact management,
          your loved ones can reach you quickly in critical situations.
        </Text>
      </View>

      {/* REGISTER */}
      <View style={styles.infoCard}>
        <Text style={styles.infoSectionTitle}>How to Register</Text>
        <Text style={styles.infoParagraph}>
          1. Open SafeWalk{'\n'}
          2. Tap Register{'\n'}
          3. Enter Name, Email, Mobile, Password{'\n'}
          4. Upload profile photo (optional){'\n'}
          5. Tap Register to create account
        </Text>
      </View>

      {/* LOGIN */}
      <View style={styles.infoCard}>
        <Text style={styles.infoSectionTitle}>How to Login</Text>
        <Text style={styles.infoParagraph}>
          1. Open SafeWalk{'\n'}
          2. Enter email & password{'\n'}
          3. Tap Login{'\n'}
          4. Access home screen features
        </Text>
      </View>

      {/* CONTACTS */}
      <View style={styles.infoCard}>
        <Text style={styles.infoSectionTitle}>Add Emergency Contacts</Text>
        <Text style={styles.infoParagraph}>
          1. Go to Contacts tab{'\n'}
          2. Enter contact name & number{'\n'}
          3. Tap Add{'\n'}
          4. Maximum 5 contacts allowed
        </Text>
      </View>

      {/* SOS */}
      <View style={styles.infoCard}>
        <Text style={styles.infoSectionTitle}>Using SOS</Text>
        <Text style={styles.infoParagraph}>
          1. Add at least one contact{'\n'}
          2. Go to SOS tab{'\n'}
          3. Tap WhatsApp or SMS button{'\n'}
          4. Or shake device twice{'\n'}
          5. Live GPS location will be sent instantly
        </Text>
      </View>

      {/* LOCATION */}
      <View style={styles.infoCard}>
        <Text style={styles.infoSectionTitle}>Live Location Sharing</Text>
        <Text style={styles.infoParagraph}>
          • High accuracy GPS location fetched{'\n'}
          • Converted into Google Maps link{'\n'}
          • Link shared to emergency contacts{'\n'}
          • Requires location permission enabled
        </Text>
      </View>

      {/* FAQ */}
      <View style={styles.infoCard}>
        <Text style={styles.infoSectionTitle}>Frequently Asked Questions</Text>
        {faqs.map((faq, index) => (
          <View key={index} style={styles.faqItem}>
            <Text style={styles.faqQuestion}>Q: {faq.q}</Text>
            <Text style={styles.faqAnswer}>A: {faq.a}</Text>
          </View>
        ))}
      </View>

      {/* DISCLAIMER */}
      <View style={styles.infoCard}>
        <Text style={styles.infoSectionTitle}>Safety Disclaimer</Text>
        <Text style={styles.infoDisclaimer}>
          SafeWalk assists during emergencies but should not replace calling official emergency services.
          Always ensure battery, GPS and network are active.
          Location accuracy may vary.
        </Text>
      </View>

    </ScrollView>
  );
}
