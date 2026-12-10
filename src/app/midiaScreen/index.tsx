import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import AppButton from '@/components/app-button';
import SearchBar from '@/components/search-bar';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useMediaLibrary } from '@/hooks/use-media-library';
import type { MediaItem } from '@/hooks/use-media-library';

type MediaFilter = 'Todos' | 'Imagens' | 'Vídeos';

const filters: MediaFilter[] = ['Todos', 'Imagens', 'Vídeos'];

export default function MidiasScreen() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<MediaFilter>('Todos');
  const [previewMedia, setPreviewMedia] = useState<MediaItem | null>(null);
  const mediaItems = useMediaLibrary();

  const filteredMedia = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('pt-BR');

    return mediaItems.filter((media) => {
      const matchesSearch = media.name
        .toLocaleLowerCase('pt-BR')
        .includes(normalizedSearch);
      const matchesFilter =
        activeFilter === 'Todos' ||
        (activeFilter === 'Imagens' && media.type === 'Imagem') ||
        (activeFilter === 'Vídeos' && media.type === 'Vídeo');

      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, mediaItems, search]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mídias</Text>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar por nome..."
        accessibilityLabel="Buscar mídias por nome"
        onClear={() => setSearch('')}
      />

      <View style={styles.filterTabs}>
        {filters.map((filter) => {
          const selected = filter === activeFilter;

          return (
            <AppButton
              key={filter}
              variant="chip"
              title={filter}
              selected={selected}
              style={styles.filterTab}
              onPress={() => setActiveFilter(filter)}
              accessibilityLabel={filter}
            />
          );
        })}
      </View>

      <ScrollView
        style={styles.mediaList}
        contentContainerStyle={styles.mediaGrid}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {filteredMedia.map((media) => (
          <MediaCard
            key={media.id}
            media={media}
            onPreview={() => setPreviewMedia(media)}
          />
        ))}
        {filteredMedia.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={28} color="#91a0b5" />
            <Text style={styles.emptyTitle}>Nenhuma mídia encontrada</Text>
            <Text style={styles.emptyDescription}>
              Tente outro nome ou filtro.
            </Text>
          </View>
        )}
        <AppButton
          variant="confirm"
          title="Adicionar mídia"
          icon="add"
          style={styles.addButton}
          onPress={() => router.push('/midiaScreen/add')}
          accessibilityLabel="Adicionar mídia"
        />
      </ScrollView>

      <Modal
        visible={previewMedia !== null}
        animationType="fade"
        onRequestClose={() => setPreviewMedia(null)}
      >
        {previewMedia && (
          <View style={styles.previewContainer}>
            <View style={styles.previewHeader}>
              <Text style={styles.previewName} numberOfLines={1}>
                {previewMedia.name}
              </Text>
              <AppButton
                variant="icon"
                icon="close"
                iconColor="#172640"
                onPress={() => setPreviewMedia(null)}
                accessibilityLabel="Fechar visualização da imagem"
              />
            </View>

            <View style={styles.previewImageContainer}>
              {previewMedia.uri ? (
                <Image
                  source={{ uri: previewMedia.uri }}
                  style={styles.previewImage}
                  resizeMode="contain"
                  accessibilityLabel={`Pré-visualização de ${previewMedia.name}`}
                />
              ) : (
                <View
                  style={[
                    styles.previewPlaceholder,
                    { backgroundColor: previewMedia.color },
                  ]}
                >
                  <View
                    style={[
                      styles.previewPlaceholderAccent,
                      { backgroundColor: previewMedia.accent },
                    ]}
                  />
                  <Text style={styles.previewPlaceholderTitle}>
                    {previewMedia.artworkLabel}
                  </Text>
                  <Ionicons
                    name={previewMedia.icon}
                    size={56}
                    color="#fff"
                  />
                </View>
              )}
            </View>

            <Text style={styles.previewDetails}>
              {previewMedia.size} · {previewMedia.type}
            </Text>
          </View>
        )}
      </Modal>
    </View>
  );
}

function MediaCard({
  media,
  onPreview,
}: {
  media: MediaItem;
  onPreview: () => void;
}) {
  return (
    <View style={styles.mediaCard}>
      <Pressable
        style={[styles.artwork, { backgroundColor: media.color }]}
        disabled={media.type !== 'Imagem'}
        onPress={onPreview}
        accessibilityRole={media.type === 'Imagem' ? 'button' : undefined}
        accessibilityLabel={
          media.type === 'Imagem'
            ? `Ampliar imagem ${media.name}`
            : undefined
        }
      >
        {media.uri && media.type === 'Imagem' && (
          <Image
            source={{ uri: media.uri }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
        )}
        {!(media.uri && media.type === 'Imagem') && (
          <>
            <View
              style={[styles.artworkAccent, { backgroundColor: media.accent }]}
            />
            <View
              style={[
                styles.artworkCopy,
                media.type === 'Vídeo' && styles.videoArtworkCopy,
              ]}
            >
              <Text style={styles.artworkEyebrow}>MÍDIA DIGITAL</Text>
              <Text style={styles.artworkTitle}>{media.artworkLabel}</Text>
              {media.type === 'Imagem' && (
                <Ionicons name={media.icon} size={29} color="#fff" />
              )}
            </View>
          </>
        )}
        {media.type === 'Vídeo' && (
          <View style={styles.playButton}>
            <Ionicons name="play" size={16} color="#fff" />
          </View>
        )}
        <View style={styles.artworkDots}>
          <Ionicons name="ellipsis-horizontal" size={14} color="#fff" />
        </View>
      </Pressable>

      <View style={styles.mediaInfo}>
        <Text style={styles.mediaName} numberOfLines={1}>
          {media.name}
        </Text>
        <Text style={styles.mediaDetails}>
          {media.size} · {media.type}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 24,
    paddingBottom: 10,
    backgroundColor: '#fff',
  },
  title: {
    marginBottom: 12,
    fontSize: 16,
    fontWeight: '700',
    color: '#172640',
  },
  filterTabs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    marginBottom: 14,
  },
  filterTab: {
    minWidth: 66,
  },
  mediaList: {
    flex: 1,
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    paddingBottom: 10,
  },
  mediaCard: {
    width: '48%',
  },
  artwork: {
    aspectRatio: 1.65,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  artworkAccent: {
    position: 'absolute',
    top: -30,
    right: -24,
    width: 96,
    height: 96,
    borderRadius: 48,
    opacity: 0.72,
  },
  artworkCopy: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoArtworkCopy: {
    position: 'absolute',
    top: 8,
    left: 8,
    alignItems: 'flex-start',
    opacity: 0.85,
  },
  artworkEyebrow: {
    marginBottom: 2,
    fontSize: 7,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#fff',
  },
  artworkTitle: {
    marginBottom: 1,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.4,
    color: '#fff',
  },
  playButton: {
    position: 'absolute',
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 17,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  artworkDots: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
  },
  mediaInfo: {
    paddingTop: 5,
  },
  mediaName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#172640',
  },
  mediaDetails: {
    marginTop: 1,
    fontSize: 11,
    color: '#8292a9',
  },
  emptyState: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 42,
  },
  emptyTitle: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '700',
    color: '#40536f',
  },
  emptyDescription: {
    marginTop: 4,
    fontSize: 12,
    color: '#8292a9',
  },
  addButton: {
    backgroundColor: '#2878ef',
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  previewContainer: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 24,
    backgroundColor: '#fff',
  },
  previewHeader: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  previewName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#172640',
  },
  previewImageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
    overflow: 'hidden',
    borderRadius: 10,
    backgroundColor: '#f1f5fb',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  previewPlaceholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  previewPlaceholderAccent: {
    position: 'absolute',
    top: -50,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    opacity: 0.72,
  },
  previewPlaceholderTitle: {
    marginBottom: 8,
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
  },
  previewDetails: {
    textAlign: 'center',
    fontSize: 12,
    color: '#8292a9',
  },
});
