# Adaptive GPS & Battery Optimization Analysis

## Project Overview

This document explains the Adaptive GPS implementation in the React Native (Expo) SOS application and how battery drain has been minimized.

The system avoids continuous GPS tracking and instead activates high-accuracy location access only during emergency scenarios.

---

# 1. Expo Location Import

**File:** frontend/components/sosScreen.jsx  
**Line:** 4  

```js
import * as Location from 'expo-location';
```

### Purpose
- Centralized usage of Expo Location.
- All GPS logic handled in a single component.

### Battery Impact
- Prevents uncontrolled or scattered location usage.
- Makes GPS activation fully controlled.

---

# 2. Adaptive GPS Helper Function

**File:** frontend/components/sosScreen.jsx  
**Lines:** 128–139  

```js
const acquireLocation = async (isEmergency = false) => {
  try {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return null;

    return await Location.getCurrentPositionAsync({
      accuracy: isEmergency
        ? Location.Accuracy.High
        : Location.Accuracy.Balanced
    });
  } catch {
    return null;
  }
};
```

## Changes Implemented

- Removed continuous tracking logic.
- Implemented single-shot location fetch.
- Added conditional accuracy switching:
  - High accuracy → Emergency only
  - Balanced accuracy → Normal use

## Battery Optimization

Traditional continuous tracking:
- watchPositionAsync
- startLocationUpdatesAsync
- Background tracking

Current implementation:
- getCurrentPositionAsync (one-time read)
- No subscriptions
- No polling
- No background tasks

GPS turns on briefly and then stops.

---

# 3. Emergency-Based GPS Activation (Voice SOS)

**File:** frontend/components/sosScreen.jsx  
**Lines:** 141–156, 171–177  

```js
let loc = await acquireLocation(true);
```

### Behavior

- GPS activates only when emergency keyword detected.
- High accuracy enabled only during emergency.
- No persistent tracking session.

### Battery Advantage

Instead of constant tracking:
- Event-driven activation.
- Single high-accuracy fetch.
- No continuous hardware usage.

---

# 4. WhatsApp SOS (Adaptive Pattern)

**File:** frontend/components/sosScreen.jsx  
**Lines:** 200–217  

```js
let loc = await acquireLocation(true);
```

### Behavior

- High accuracy only during SOS action.
- One-time GPS read.
- No background tracking.

---

# 5. Background Location Disabled (Expo Config)

**File:** frontend/app.json  
**Lines:** 61–68  

```json
"isIosBackgroundLocationEnabled": false,
"isAndroidBackgroundLocationEnabled": false
```

### Impact

- Background location completely disabled.
- Prevents continuous GPS usage at framework level.
- No unintended tracking.

---

# 6. Android Manifest Configuration

**File:** frontend/android/app/src/main/AndroidManifest.xml  

Key Observations:

- No ACCESS_BACKGROUND_LOCATION permission.
- Foreground service type set to "sensors".
- No foregroundServiceType="location".

### Impact

- Shake detection runs via sensors only.
- GPS not bound to foreground service.
- Prevents continuous background GPS usage.

---

# 7. No Continuous GPS APIs Used

The project does NOT use:

- Location.watchPositionAsync
- Location.startLocationUpdatesAsync
- Background task registration for location

### Why This Matters

Continuous GPS model:
- Keeps hardware active
- High battery consumption

Current Adaptive Model:
- Event-based GPS activation
- Single read per emergency
- No persistent subscription
- No cleanup required

---

# Final Battery Optimization Summary

Implemented strategies:

1. Removed continuous GPS tracking
2. Disabled background location
3. Used single-shot getCurrentPositionAsync
4. Conditional accuracy switching
5. High accuracy only during emergencies
6. No background services for location
7. Event-driven activation only
8. No polling or timers

---

# Result

The application now:

- Activates GPS only during emergencies
- Minimizes hardware activation time
- Prevents unnecessary battery drain
- Maintains accurate emergency location delivery
- Avoids continuous background tracking
