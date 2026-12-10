import { View, Pressable, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Href, router, usePathname } from 'expo-router';
import { useState } from 'react';

import { styles } from './menu.styles';

function BottomItem({
  icon,
  label,
  route,
  active = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  route: Href;
  active?: boolean;
}) {
  const [pressed, setPressed] = useState(false);

  const handlePress = () => {
    setPressed(true);

    setTimeout(() => {
      setPressed(false);
    }, 300);

    router.push(route);
  };

  return (
    <Pressable
      style={styles.bottomItem}
      onPress={handlePress}
    >
      <View
        style={[
          styles.menuButton,
          pressed && styles.menuButtonPressed,
        ]}
      >
        <Ionicons
          name={icon}
          size={29}
          color={active ? '#545bd6' : '#222'}
        />

        <Text
          style={[
            styles.bottomLabel,
            active && styles.bottomLabelActive,
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

export default function Menu() {
  const pathname = usePathname();

  return (
    <View style={styles.bottomNavigation}>

      <BottomItem
        icon="home-outline"
        label="Início"
        route="/"
        active={pathname === '/'}
      />

      <BottomItem
        icon="desktop-outline"
        label="Telas"
        route="/screen"
        active={pathname.startsWith('/screen')}
      />

      <BottomItem
        icon="images-outline"
        label="Mídias"
        route="/midiaScreen"
        active={pathname.startsWith('/midiaScreen')}
      />

      <BottomItem
        icon="list-outline"
        label="Playlist"
        route="/playlistScreen"
        active={pathname.startsWith('/playlistScreen')}
      />

      <BottomItem
        icon="ellipsis-horizontal"
        label="Mais"
        route="/more"
        active={pathname.startsWith('/moreScreen')}
      />

    </View>
  );
}