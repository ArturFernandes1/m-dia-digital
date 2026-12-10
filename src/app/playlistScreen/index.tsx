import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import AppButton from '@/components/app-button';
import PageHeader from '@/components/page-header';
import { usePlaylistLibrary } from '@/hooks/use-playlist-library';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function PlaylistScreen() {
  const playlists = usePlaylistLibrary();

  return (
    <View style={styles.container}>
      <PageHeader title="Playlist" onBack={() => router.back()} />

      <View style={styles.introduction}>
        <PlaylistMark />
        <Text style={styles.description}>
          Organize os conteúdos que serão{'\n'}exibidos em suas telas
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Minhas Playlists</Text>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {playlists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            name={playlist.name}
            description={playlist.description}
            mediaCount={playlist.mediaCount}
            screenCount={playlist.screenCount}
            status={playlist.status}
          />
        ))}
      </ScrollView>

      <AppButton
        variant="confirm"
        title="Criar Playlist"
        icon="add"
        style={styles.createButton}
        onPress={() => router.push('/playlistScreen/create')}
        accessibilityLabel="Criar Playlist"
      />
    </View>
  );
}

function PlaylistCard({
  name,
  description,
  mediaCount,
  screenCount,
  status,
}: {
  name: string;
  description: string;
  mediaCount: number;
  screenCount: number;
  status: 'Ativa' | 'Nova';
}) {
  return (
    <View style={styles.card}>
      <View style={styles.thumbnail}>
        <PlaylistMark small />
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.cardDescription} numberOfLines={1}>
          {description}
        </Text>
        <View style={styles.metadata}>
          <View style={styles.metadataItem}>
            <Ionicons name="images-outline" size={14} color="#666" />
            <Text style={styles.metadataText}>{mediaCount} mídias</Text>
          </View>
          <View style={styles.metadataItem}>
            <Ionicons name="desktop-outline" size={14} color="#666" />
            <Text style={styles.metadataText}>
              {screenCount} {screenCount === 1 ? 'Tela' : 'Telas'}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.status}>{status}</Text>
    </View>
  );
}

function PlaylistMark({ small = false }: { small?: boolean }) {
  const size = small ? 42 : 54;
  const offset = small ? 6 : 8;
  const playSize = small ? 16 : 21;

  return (
    <View style={[styles.mark, { width: size, height: size * 0.82 }]}>
      <View
        style={[
          styles.markOutline,
          {
            top: 0,
            left: offset * 1.5,
            width: size * 0.68,
            height: size * 0.68,
          },
        ]}
      />
      <View
        style={[
          styles.markOutline,
          {
            top: offset * 0.65,
            left: offset * 0.65,
            width: size * 0.68,
            height: size * 0.68,
          },
        ]}
      />
      <View
        style={[
          styles.markFront,
          {
            top: offset * 1.3,
            left: 0,
            width: size * 0.68,
            height: size * 0.68,
          },
        ]}
      >
        <Ionicons name="play" size={playSize} color="#fff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 8,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  introduction: {
    alignItems: 'center',
    marginBottom: 14,
  },
  mark: {
    position: 'relative',
  },
  markOutline: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#3155e8',
    borderRadius: 1,
  },
  markFront: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3155e8',
    borderRadius: 1,
  },
  description: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '600',
    color: '#111',
    textAlign: 'center',
  },
  sectionTitle: {
    marginBottom: 7,
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
  },
  list: {
    flex: 1,
  },
  listContent: {
    gap: 8,
    paddingBottom: 4,
  },
  card: {
    minHeight: 86,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  thumbnail: {
    width: 80,
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
    backgroundColor: '#b8d8f2',
  },
  cardContent: {
    flex: 1,
    minWidth: 0,
    marginLeft: 9,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: '#777',
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 4,
  },
  metadataItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metadataText: {
    fontSize: 12,
    color: '#666',
  },
  status: {
    alignSelf: 'flex-start',
    marginLeft: 8,
    marginTop: 10,
    fontSize: 12,
    fontWeight: '600',
    color: '#28b84b',
  },
  createButton: {
    width: '68%',
    alignSelf: 'center',
    marginTop: 8,
    backgroundColor: '#2878ef',
  },
});
