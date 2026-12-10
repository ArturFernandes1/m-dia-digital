import { useSyncExternalStore } from 'react';
import { Appearance } from 'react-native';

function subscribe(listener: () => void) {
  const subscription = Appearance.addChangeListener(listener);
  return () => subscription.remove();
}

function getSnapshot() {
  return Appearance.getColorScheme();
}

function getServerSnapshot() {
  return 'light' as const;
}

export function useColorScheme() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
