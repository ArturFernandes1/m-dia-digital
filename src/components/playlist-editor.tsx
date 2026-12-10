import Ionicons from '@expo/vector-icons/Ionicons';
import { Component, useEffect, useState } from 'react';
import {
  Animated,
  Image,
  PanResponder,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { useEventListener } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import type { MediaItem } from '@/hooks/use-media-library';

type PlaylistEditorProps = {
  name: string;
  selectedMedia: MediaItem[];
  imageDurationIndex: number;
  imageDurations: number[];
  videoDuration: string;
  onAddMedia: () => void;
  onRemoveMedia: (media: MediaItem) => void;
  onReorderMedia: (fromIndex: number, toIndex: number) => void;
  onSave: () => void;
};

type EditorTab = 'Sequência' | 'Pré-visualização';

const tabs: EditorTab[] = ['Sequência', 'Pré-visualização'];
const mediaRowStep = 85;

export default function PlaylistEditor({
  name,
  selectedMedia,
  imageDurationIndex,
  imageDurations,
  videoDuration,
  onAddMedia,
  onRemoveMedia,
  onReorderMedia,
  onSave,
}: PlaylistEditorProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('Sequência');
  const [openMediaMenu, setOpenMediaMenu] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <View style={styles.playlistHeading}>
        <View style={styles.playlistIcon}>
          <Ionicons name="albums" size={17} color="#2878ef" />
        </View>
        <Text style={styles.playlistName} numberOfLines={1}>
          {name || 'Nova playlist'}
        </Text>
        <View style={styles.activeBadge}>
          <View style={styles.activeDot} />
          <Text style={styles.activeText}>Ativa</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <Pressable
              key={tab}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {activeTab === 'Sequência' ? (
        <ScrollView
          style={styles.tabContent}
          contentContainerStyle={styles.sequence}
          showsVerticalScrollIndicator={false}
        >
          {selectedMedia.map((media, index) => (
            <SequenceMediaRow
              key={media.id}
              media={media}
              index={index}
              imageDuration={imageDurations[imageDurationIndex]}
              openMenu={openMediaMenu === media.id}
              onToggleMenu={() =>
                setOpenMediaMenu((current) =>
                  current === media.id ? null : media.id
                )
              }
              onRemove={() => {
                onRemoveMedia(media);
                setOpenMediaMenu(null);
              }}
              onReorder={onReorderMedia}
              itemCount={selectedMedia.length}
            />
          ))}
        </ScrollView>
      ) : (
        <PlaylistPreview
          selectedMedia={selectedMedia}
          imageDuration={imageDurations[imageDurationIndex]}
          videoDuration={videoDuration}
        />
      )}

      {activeTab === 'Sequência' ? (
        <View style={styles.footer}>
          <Pressable
            style={styles.addMediaButton}
            onPress={onAddMedia}
            accessibilityRole="button"
            accessibilityLabel="Adicionar mídia"
          >
            <Ionicons name="add" size={17} color="#0878f9" />
            <Text style={styles.addMediaText}>Adicionar mídia</Text>
          </Pressable>
          <Pressable
            style={styles.saveButton}
            onPress={onSave}
            accessibilityRole="button"
            accessibilityLabel="Salvar playlist"
          >
            <Text style={styles.saveButtonText}>Salvar</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

function PlaylistPreview({
  selectedMedia,
  imageDuration,
  videoDuration,
}: {
  selectedMedia: MediaItem[];
  imageDuration: number;
  videoDuration: string;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState('');
  const mediaIndex = selectedMedia.length
    ? currentIndex % selectedMedia.length
    : 0;
  const currentMedia = selectedMedia[mediaIndex];
  const videoDurationInSeconds = Number.parseInt(videoDuration, 10);
  const currentDuration =
    currentMedia?.type === 'Imagem'
      ? imageDuration
      : Number.isFinite(videoDurationInSeconds)
        ? videoDurationInSeconds
        : 10;

  useEffect(() => {
    if (!isPlaying || !currentMedia) {
      return;
    }

    if (currentMedia.type === 'Vídeo' && currentMedia.uri && videoDuration === 'Reproduzir até o fim') {
      return;
    }

    const timer = setTimeout(() => {
      setCurrentIndex((index) => (index + 1) % selectedMedia.length);
    }, currentDuration * 1000);

    return () => clearTimeout(timer);
  }, [
    currentDuration,
    currentMedia,
    isPlaying,
    selectedMedia.length,
    videoDuration,
  ]);

  const togglePlayback = () => {
    if (!selectedMedia.length) {
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
      return;
    }

    setCurrentIndex(0);
    setPlaybackError('');
    setIsPlaying(true);
  };

  const handleVideoEnded = () => {
    setCurrentIndex((index) => (index + 1) % selectedMedia.length);
  };

  const handleVideoError = (message: string) => {
    setPlaybackError(message);
    setIsPlaying(false);
  };

  return (
    <View style={[styles.tabContent, styles.preview]}>
      <View style={styles.previewStage}>
        {currentMedia ? (
          <>
            {isPlaying && currentMedia.type === 'Vídeo' && currentMedia.uri ? (
              <PlaylistVideo
                key={currentMedia.id}
                uri={currentMedia.uri}
                onEnded={handleVideoEnded}
                onError={handleVideoError}
              />
            ) : (
              <MediaThumbnail
                media={currentMedia}
                style={styles.previewArtwork}
              />
            )}
            <Text style={styles.previewTitle} numberOfLines={1}>
              {currentMedia.name}
            </Text>
            <Text style={styles.previewDescription}>
              {mediaIndex + 1} de {selectedMedia.length} ·{' '}
              {currentMedia.type === 'Imagem'
                ? `${imageDuration} segundos`
                : videoDuration}
            </Text>
            {playbackError ? (
              <Text style={styles.playbackError} accessibilityRole="alert">
                Não foi possível reproduzir este vídeo: {playbackError}
              </Text>
            ) : null}
          </>
        ) : (
          <Text style={styles.emptyText}>
            Adicione mídias para visualizar a playlist.
          </Text>
        )}
      </View>
      <Pressable
        style={[
          styles.playButton,
          selectedMedia.length === 0 && styles.disabledPlayButton,
        ]}
        onPress={togglePlayback}
        disabled={selectedMedia.length === 0}
        accessibilityRole="button"
        accessibilityLabel={isPlaying ? 'Parar playlist' : 'Reproduzir playlist'}
      >
        <Ionicons
          name={isPlaying ? 'stop' : 'play'}
          size={18}
          color="#fff"
        />
        <Text style={styles.playButtonText}>
          {isPlaying ? 'Parar' : 'Reproduzir playlist'}
        </Text>
      </Pressable>
    </View>
  );
}

function PlaylistVideo({
  uri,
  onEnded,
  onError,
}: {
  uri: string;
  onEnded: () => void;
  onError: (message: string) => void;
}) {
  const player = useVideoPlayer(uri);

  useEventListener(player, 'playToEnd', onEnded);
  useEventListener(player, 'statusChange', ({ status, error }) => {
    if (status === 'error' && error) {
      onError(error.message);
    }
  });

  useEffect(() => {
    player.play();
    return () => player.pause();
  }, [player]);

  return (
    <VideoView
      player={player}
      style={styles.previewArtwork}
      contentFit="contain"
      nativeControls={false}
    />
  );
}

type SequenceMediaRowProps = {
  media: MediaItem;
  index: number;
  imageDuration: number;
  openMenu: boolean;
  onToggleMenu: () => void;
  onRemove: () => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  itemCount: number;
};

class SequenceMediaRow extends Component<
  SequenceMediaRowProps,
  { isDragging: boolean }
> {
  state = { isDragging: false };
  private dragActive = false;
  private hasMoved = false;
  private startIndex = this.props.index;
  private currentIndex = this.props.index;
  private translateY = new Animated.Value(0);
  private panResponder = PanResponder.create({
    onMoveShouldSetPanResponderCapture: () => this.dragActive,
    onPanResponderGrant: () => {
      this.hasMoved = true;
    },
    onPanResponderMove: (_, gestureState) => {
      const targetIndex = Math.max(
        0,
        Math.min(
          this.props.itemCount - 1,
          this.startIndex + Math.round(gestureState.dy / mediaRowStep)
        )
      );
      this.translateY.setValue(
        gestureState.dy - (targetIndex - this.startIndex) * mediaRowStep
      );
      if (targetIndex !== this.currentIndex) {
        this.props.onReorder(this.currentIndex, targetIndex);
        this.currentIndex = targetIndex;
      }
    },
    onPanResponderRelease: () => this.finishDrag(),
    onPanResponderTerminate: () => this.finishDrag(),
  });

  componentDidUpdate(previousProps: SequenceMediaRowProps) {
    if (!this.dragActive && previousProps.index !== this.props.index) {
      this.currentIndex = this.props.index;
    }
  }

  private startDrag = () => {
    this.dragActive = true;
    this.startIndex = this.props.index;
    this.currentIndex = this.props.index;
    this.setState({ isDragging: true });
  };

  private cancelLongPress = () => {
    if (this.dragActive && !this.hasMoved) {
      this.dragActive = false;
      this.setState({ isDragging: false });
    }
  };

  private finishDrag = () => {
    this.dragActive = false;
    this.hasMoved = false;
    this.currentIndex = this.props.index;
    this.translateY.setValue(0);
    this.setState({ isDragging: false });
  };

  render() {
    const {
      media,
      imageDuration,
      openMenu,
      onToggleMenu,
      onRemove,
    } = this.props;

    return (
      <Animated.View
        {...this.panResponder.panHandlers}
        style={[
          styles.mediaRow,
          this.state.isDragging && styles.draggingMediaRow,
          { transform: [{ translateY: this.translateY }] },
        ]}
      >
        <Pressable
          style={styles.dragHandle}
          delayLongPress={250}
          onLongPress={this.startDrag}
          onPressOut={this.cancelLongPress}
          accessibilityRole="button"
          accessibilityLabel={`Segure e arraste para reordenar ${media.name}`}
        >
          <Ionicons name="reorder-three" size={23} color="#3155a4" />
        </Pressable>
        <MediaThumbnail media={media} />
        <View style={styles.mediaInfo}>
          <Text style={styles.mediaName} numberOfLines={1}>
            {media.name}
          </Text>
          <Text style={styles.mediaDetails} numberOfLines={1}>
            {media.type} ·{' '}
            {media.type === 'Imagem' ? `${imageDuration} segundos` : 'Até o fim'}
          </Text>
        </View>
        <Pressable
          style={styles.optionsButton}
          onPress={onToggleMenu}
          accessibilityRole="button"
          accessibilityLabel={`Opções de ${media.name}`}
        >
          <Ionicons name="ellipsis-vertical" size={17} color="#3155a4" />
        </Pressable>
        {openMenu ? (
          <Pressable
            style={styles.removeMenu}
            onPress={onRemove}
            accessibilityRole="button"
            accessibilityLabel={`Remover ${media.name}`}
          >
            <Text style={styles.removeMenuText}>Remover</Text>
          </Pressable>
        ) : null}
      </Animated.View>
    );
  }
}

function MediaThumbnail({
  media,
  style,
}: {
  media: MediaItem;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        styles.thumbnail,
        { backgroundColor: media.color },
        style,
      ]}
    >
      {media.uri && media.type === 'Imagem' ? (
        <Image
          source={{ uri: media.uri }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          accessibilityLabel={media.name}
        />
      ) : (
        <>
          <Text style={styles.thumbnailLabel} numberOfLines={2}>
            {media.artworkLabel}
          </Text>
          {media.type === 'Vídeo' ? (
            <Ionicons name="play-circle" size={19} color="#fff" />
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  playlistHeading: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  playlistIcon: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7,
    backgroundColor: '#eaf2ff',
  },
  playlistName: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#172640',
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#e8f8ef',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1bb65c',
  },
  activeText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#258851',
  },
  tabs: {
    height: 36,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e7edf5',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#0878f9',
  },
  tabText: {
    fontSize: 10,
    color: '#71819a',
  },
  activeTabText: {
    fontWeight: '700',
    color: '#0878f9',
  },
  tabContent: {
    flex: 1,
  },
  sequence: {
    gap: 5,
    paddingTop: 8,
    paddingBottom: 8,
  },
  mediaRow: {
    minHeight: 80,
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: '#e2eaf5',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  thumbnail: {
    width: 60,
    height: 60,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  thumbnailLabel: {
    paddingHorizontal: 2,
    fontSize: 6,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
  },
  mediaInfo: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  mediaName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#40536f',
  },
  mediaDetails: {
    fontSize: 11,
    color: '#91a0b5',
  },
  optionsButton: {
    width: 23,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dragHandle: {
    width: 30,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: '#f1f6fc',
  },
  draggingMediaRow: {
    zIndex: 2,
    elevation: 3,
    borderColor: '#78b2ff',
    backgroundColor: '#f5f9ff',
  },
  removeMenu: {
    position: 'absolute',
    zIndex: 2,
    top: 34,
    right: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#fff',
    elevation: 4,
    shadowColor: '#172640',
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  removeMenuText: {
    fontSize: 11,
    color: '#c62828',
  },
  addMediaButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 2,
    borderWidth: 1,
    borderColor: '#78b2ff',
    borderRadius: 7,
  },
  addMediaText: {
    fontSize: 10,
    color: '#0878f9',
  },
  preview: {
    padding: 12,
    gap: 12,
  },
  previewStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  previewArtwork: {
    width: '100%',
    height: 190,
    borderRadius: 10,
  },
  previewTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#40536f',
  },
  previewDescription: {
    fontSize: 10,
    color: '#71819a',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 11,
    color: '#71819a',
    textAlign: 'center',
  },
  playbackError: {
    color: '#c62828',
    fontSize: 11,
    textAlign: 'center',
  },
  playButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 8,
    backgroundColor: '#0878f9',
  },
  disabledPlayButton: {
    opacity: 0.5,
  },
  playButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  saveButton: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#0878f9',
  },
  footer: {
    gap: 8,
    paddingTop: 8,
  },
  saveButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
  },
});
