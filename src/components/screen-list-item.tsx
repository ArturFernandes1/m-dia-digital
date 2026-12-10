import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenData } from '@/types/screen';

type ScreenListItemProps = {
  screen: ScreenData;
  onOptionsPress: () => void;
  onOpen: () => void;
};

export default function ScreenListItem({
  screen,
  onOptionsPress,
  onOpen,
}: ScreenListItemProps) {
  return (
    <View style={styles.card}>
      <Pressable
        style={styles.cardMain}
        onPress={onOpen}
        accessibilityRole="button"
        accessibilityLabel={`Abrir detalhes de ${screen.name}`}
      >
        <View style={[styles.screenIcon, { backgroundColor: screen.color }]}>
          <Ionicons name="desktop-outline" size={30} color="#111" />
        </View>

        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle}>{screen.name}</Text>
          <View style={styles.online}>
            <View
              style={[
                styles.onlineDot,
                screen.status === 'Offline' && styles.offlineDot,
              ]}
            />
            <Text
              style={[
                styles.onlineText,
                screen.status === 'Offline' && styles.offlineText,
              ]}
            >
              {screen.status}
            </Text>
          </View>
          <Text style={styles.playlist}>Playlist: {screen.playlist}</Text>
        </View>

      </Pressable>

      <View style={styles.actions}>
        <Pressable
          style={styles.actionButton}
          onPress={onOptionsPress}
          accessibilityRole="button"
          accessibilityLabel={`Mais opções para ${screen.name}`}
        >
          <Ionicons name="ellipsis-vertical" size={22} color="#252525" />
        </Pressable>
        <Pressable
          style={styles.actionButton}
          onPress={onOpen}
          accessibilityRole="button"
          accessibilityLabel={`Abrir ${screen.name}`}
        >
          <Ionicons name="chevron-forward" size={22} color="#252525" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    minHeight: 86,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 86,
  },
  screenIcon: {
    width: 80,
    height: 76,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 9,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },
  online: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#20C45A',
    marginRight: 3,
  },
  onlineText: {
    fontSize: 12,
    color: '#20A94D',
  },
  offlineDot: {
    backgroundColor: '#8997AB',
  },
  offlineText: {
    color: '#8997AB',
  },
  playlist: {
    fontSize: 12,
    color: '#777',
  },
  actions: {
    width: 28,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  actionButton: {
    width: 28,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
