import { StyleSheet } from "react-native";

// Global theme – modern, clean palette
const theme = {
  primary: '#1E3A8A',          // Deep blue
  Dark: '#111827',             // Dark text / header
  Light: '#4338CA',            // Accent indigo
  bg: '#F4F6F9',               // Light grey background
  text: '#111827',             // Primary text
  textSecondary: '#6B7280',    // Secondary text
  white: '#FFFFFF',
  danger: '#DC2626',
  success: '#10B981',
  cardBg: '#FFFFFF',           // Card background
  border: '#E5E7EB',           // Soft border
};

const styles = StyleSheet.create({
  // Layout
  fullScreen: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: theme.bg,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: theme.bg,
  },

  // Global header
  globalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: theme.bg,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    shadowColor: '#00000014',
    shadowOpacity: 0.6,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  globalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  globalHeaderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  globalHeaderAvatarFallback: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  globalHeaderAvatarText: {
    color: theme.white,
    fontWeight: '700',
    fontSize: 16,
  },
  globalHeaderTextWrap: {
    justifyContent: 'center',
  },
  globalHeaderWelcome: {
    fontSize: 12,
    color: theme.textSecondary,
  },
  globalHeaderName: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.Dark,
  },
  globalHeaderLogoutBtn: {
    padding: 8,
    borderRadius: 999,
  },
  // Bottom tab bar – floating, premium
  bottomNavWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  tabbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 28,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 12,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  tabItemSos: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  // Inner container for primary tabs (Contacts, Info, Profile) – matches SOS structure
  tabItemInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0,
    shadowRadius: 8,
    elevation: 0,
  },
  tabItemInnerActive: {
    backgroundColor: 'rgba(30, 58, 138, 0.12)',
    borderColor: 'rgba(30, 58, 138, 0.25)',
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  tabItemSosInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(220, 38, 38, 0.12)',
    borderWidth: 2,
    borderColor: 'rgba(220, 38, 38, 0.35)',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  tabItemSosActive: {
    backgroundColor: 'rgba(220, 38, 38, 0.2)',
    borderColor: 'rgba(220, 38, 38, 0.5)',
    shadowOpacity: 0.45,
  },
  tabIconLabelGap: {
    marginTop: 6,
  },
  tabLabel: {
    color: theme.textSecondary,
    fontWeight: '600',
    fontSize: 11,
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    color: theme.primary,
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 0.3,
  },
  tabLabelSos: {
    color: theme.textSecondary,
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 0.4,
  },
  tabLabelSosActive: {
    color: theme.danger,
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 0.4,
  },

  // Generic screens
  screen: {
    flex: 1,
    paddingHorizontal: 0,
  },
  screenContent: {
    paddingVertical: 16,
    paddingHorizontal: 0,
  },

  // Cards
  sosCard: {
    backgroundColor: 'transparent',
    borderRadius: 0,
    padding: 0,
    elevation: 0,
    marginBottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: theme.cardBg,
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#00000022',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.border,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.text,
  },
  cardSubtitle: {
    fontSize: 13,
    color: theme.textSecondary,
    opacity: 0.9,
    marginTop: 4,
  },

  sosButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  sosButton: {
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 16,
    shadowColor: '#1E3A8A55',
    shadowOpacity: 0.7,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 12 },
    borderWidth: 4,
    borderColor: theme.white,
  },
  sosText: {
    fontSize: 32,
    color: theme.white,
    fontWeight: '900',
    letterSpacing: 4,
    fontFamily: 'System',
  },

  // SOS quick actions (WhatsApp / SMS)
  actionButtonsContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  sosIconButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosIconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: theme.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#00000033',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    borderWidth: 1,
    borderColor: theme.border,
  },
  sosIconLabel: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: theme.text,
    textAlign: 'center',
  },

  sosIconImage: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  sosSvgIcon: {
    width: 55,
    height: 55,
    resizeMode: 'contain',
  },

  sosSvgIconSmall: {
    width: 55,
    height: 55,
    resizeMode: 'contain',
  },

  primaryText: {
    marginTop: 24,
    color: theme.textSecondary,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  warnText: {
    marginTop: 24,
    color: theme.textSecondary,
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.9,
  },
  voiceListeningText: {
    marginTop: 12,
    color: theme.success,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    opacity: 0.9,
  },

  // Forms / inputs
  formRow: {
    marginTop: 12,
    gap: 12,
  },
  input: {
    backgroundColor: theme.white,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: theme.text,
    fontSize: 15,
  },

  // Primary button
  addBtn: {
    backgroundColor: theme.primary,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#00000033',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  addBtnText: {
    color: theme.white,
    fontWeight: '700',
    letterSpacing: 0.5,
    fontSize: 16,
  },

  // Contact rows / list items
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.cardBg,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.border,
    elevation: 2,
    shadowColor: '#00000022',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  contactName: {
    fontWeight: '700',
    color: theme.text,
    fontSize: 16,
  },
  contactPhone: {
    color: theme.textSecondary,
    opacity: 0.9,
    marginTop: 4,
    fontSize: 14,
  },

  secondaryBtn: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  secondaryBtnText: {
    color: theme.Dark,
    fontWeight: '600',
    fontSize: 14,
  },
  deleteBtn: {
    backgroundColor: theme.danger,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  deleteText: {
    color: theme.white,
    fontWeight: '700',
    fontSize: 14,
  },

  contactsList: {
    marginTop: 8,
    flexGrow: 0,
  },
  contactsListContent: {
    paddingBottom: 8,
  },

  contactsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  contactDeleteBtn: {
    padding: 8,
  },
  // Contact page – no card/container, blends with page
  contactSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  contactSectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000000',
  },
  contactSectionSubtitle: {
    fontSize: 13,
    color: '#1F2937',
    marginTop: 4,
  },
  contactListItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.12)',
  },
  contactNameLight: {
    fontWeight: '700',
    color: '#000000',
    fontSize: 16,
  },
  contactPhoneLight: {
    color: '#374151',
    marginTop: 4,
    fontSize: 14,
  },
  contactSectionWarn: {
    marginTop: 12,
    color: '#1F2937',
    fontWeight: '600',
    fontSize: 14,
  },
  // Standalone contact list (e.g. /contacts) – clean list, no card, light bg
  contactListItemStandalone: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },


profileImage: {
  width: 100,
  height: 100,
  borderRadius: 50,
  alignSelf: 'center',
  marginVertical: 16,
  borderWidth: 3,
  borderColor: '#E5E7EB',
},

  // Home screen
  homeContent: {
    flex: 1,
    paddingHorizontal: 0,
    paddingBottom: 90,
  },
  // Home header row
  homeHeaderRow: {
    paddingHorizontal: 4,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  homeWelcome: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.Dark,
  },
  homeLogoutText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.danger,
  },

  homeContactsCtaWrapper: {
    paddingHorizontal: 4,
    marginTop: 8,
  },

  sosIconGlyph: {
    fontSize: 22,
  },

  authLinkText: {
    fontWeight: '600',
    color: theme.primary,
  },

// Profile UI Enhancements
  profileImageContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: '#F3F4F6',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageLarge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
  },
  inputWrapper: {
    marginBottom: 18,
  },
  profileLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 6,
    marginLeft: 4,
  },
  profileInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  modernBtn: {
    flexDirection: 'row',
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  detailText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },// INFORMATION SCREEN STYLES

infoScrollContent: {
  paddingHorizontal: 20,
  paddingTop: 20,
  paddingBottom: 120,
},

infoCard: {
  backgroundColor: theme.cardBg,
  borderRadius: 20,
  paddingVertical: 22,
  paddingHorizontal: 18,
  marginBottom: 20,
  borderWidth: 1,
  borderColor: theme.border,
},

infoTitle: {
  fontSize: 30,
  fontWeight: '900',
  color: theme.Dark,
  marginBottom: 14,
  textAlign: 'center',
  letterSpacing: 0.5,
},

infoSectionTitle: {
  fontSize: 22,
  fontWeight: '800',
  color: theme.Dark,
  marginBottom: 14,
  letterSpacing: 0.3,
},

infoParagraph: {
  fontSize: 16,
  color: theme.text,
  lineHeight: 26,
  marginBottom: 8,
},

infoDisclaimer: {
  fontSize: 14,
  color: theme.textSecondary,
  lineHeight: 22,
  fontStyle: 'italic',
  marginTop: 10,
},

faqItem: {
  marginBottom: 18,
  paddingBottom: 14,
  borderBottomWidth: 1,
  borderBottomColor: theme.border,
},

faqQuestion: {
  fontSize: 16,
  fontWeight: '700',
  color: theme.Dark,
  marginBottom: 6,
},

faqAnswer: {
  fontSize: 15,
  color: theme.text,
  lineHeight: 22,
},
});
export default styles;