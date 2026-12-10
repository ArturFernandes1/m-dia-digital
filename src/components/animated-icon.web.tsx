import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  Keyframe,
  Easing,
} from 'react-native-reanimated';
import * as SplashScreen from 'expo-splash-screen';

const SPLASH_DURATION = 5000;
const LOGO_WIDTH = Dimensions.get('window').width * 0.75;
const DURATION = 300;

export function AnimatedSplashOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    SplashScreen.hideAsync();

    const timer = setTimeout(() => {
      setVisible(false);
    }, SPLASH_DURATION);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.splashOverlay}>
      <Image
        style={styles.image}
        source={require('@/assets/imgs/splash-logo.png')}
        contentFit="contain"
      />
    </View>
  );
}

// ========================================
// ANIMAÇÃO DO FUNDO
// ========================================

const keyframe = new Keyframe({
  0: {
    transform: [{ scale: 0 }],
  },

  60: {
    transform: [{ scale: 1.2 }],
    easing: Easing.elastic(1.2),
  },

  100: {
    transform: [{ scale: 1 }],
    easing: Easing.elastic(1.2),
  },
});

// ========================================
// ANIMAÇÃO DO LOGO
// ========================================

const logoKeyframe = new Keyframe({
  0: {
    opacity: 0,
  },

  60: {
    transform: [{ scale: 1.2 }],
    opacity: 0,
    easing: Easing.elastic(1.2),
  },

  100: {
    transform: [{ scale: 1 }],
    opacity: 1,
    easing: Easing.elastic(1.2),
  },
});

// ========================================
// ANIMAÇÃO DO GLOW
// ========================================

const glowKeyframe = new Keyframe({
  0: {
    transform: [
      { rotateZ: '-180deg' },
      { scale: 0.8 },
    ],
    opacity: 0,
  },

  30: {
    transform: [
      { rotateZ: '0deg' },
      { scale: 1 },
    ],
    opacity: 1,
    easing: Easing.elastic(0.7),
  },

  100: {
    transform: [
      { rotateZ: '720deg' },
    ],
    opacity: 1,
  },
});

// ========================================
// ÍCONE ANIMADO
// ========================================

export function AnimatedIcon() {
  return (
    <View style={styles.iconContainer}>

      {/* GLOW */}
      <Animated.View
        entering={glowKeyframe.duration(1200)}
        style={styles.glow}
      />

      {/* FUNDO DO ÍCONE */}
      <Animated.View
        style={styles.background}
        entering={keyframe.duration(DURATION)}
      >
        <View style={styles.expoLogoBackground} />
      </Animated.View>

      {/* LOGO */}
      <Animated.View
        style={styles.imageContainer}
        entering={logoKeyframe.duration(DURATION)}
      >
        <Image
          source={require('@/assets/imgs/splash-logo.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </Animated.View>

    </View>
  );
}

// ========================================
// STYLES
// ========================================

const styles = StyleSheet.create({

  // SPLASH
  splashOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },

  image: {
    width: LOGO_WIDTH,
    height: LOGO_WIDTH * 0.65,
  },

  // CONTAINER
  container: {
    alignItems: 'center',
    width: '100%',
    zIndex: 1000,
    position: 'absolute',
    top: 128 / 2 + 138,
  },

  // ÍCONE
  iconContainer: {
    width: 128,
    height: 128,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // FUNDO
  background: {
    width: 128,
    height: 128,
    position: 'absolute',
  },

  expoLogoBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#17488C',
    borderRadius: 64,
  },

  // LOGO
  imageContainer: {
    width: 90,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: 80,
    height: 80,
  },

  // GLOW
  glow: {
    width: 201,
    height: 201,
    position: 'absolute',
    borderRadius: 100.5,
    backgroundColor: 'rgba(23, 72, 140, 0.15)',
  },
});