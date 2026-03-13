/**
 * Safe wrapper for expo-speech-recognition.
 * When running in Expo Go, the native module is not available and require() throws.
 * This wrapper catches that and exports no-ops so the app still runs (shake + buttons work).
 * Voice commands only work in a development build (npx expo prebuild + run).
 */
let ExpoSpeechRecognitionModule = null;
let useSpeechRecognitionEvent = null;

try {
  const speech = require('expo-speech-recognition');
  ExpoSpeechRecognitionModule = speech.ExpoSpeechRecognitionModule;
  useSpeechRecognitionEvent = speech.useSpeechRecognitionEvent;
} catch (e) {
  if (__DEV__) {
    console.warn('[Voice] Speech recognition not available (use a dev build for voice):', e?.message);
  }
}

// No-op so we can always call useSpeechRecognitionEvent(...) when module is missing
const noopHook = () => {};
const useSpeechRecognitionEventSafe = useSpeechRecognitionEvent ?? noopHook;

export { ExpoSpeechRecognitionModule, useSpeechRecognitionEventSafe as useSpeechRecognitionEvent };
