import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import { useMediaLibrary } from '@/hooks/use-media-library';
import type { MediaItem } from '@/hooks/use-media-library';
import { addPlaylist } from '@/hooks/use-playlist-library';
import PageHeader from '@/components/page-header';
import PlaylistEditor from '@/components/playlist-editor';
import SuccessConfirmation from '@/components/success-confirmation';

const imageDurations = [5, 10, 15, 20];
const videoDurations = ['Reproduzir até o fim', '5 segundos', '10 segundos'];

type PlaylistDraft = {
  name: string;
  description: string;
  selectedMedia: MediaItem[];
  imageDurationIndex: number;
  videoDurationIndex: number;
};

let playlistDraft: PlaylistDraft | null = null;

export default function CreatePlaylistScreen() {
  const mediaItems = useMediaLibrary();
  const [name, setName] = useState(() => playlistDraft?.name ?? '');
  const [description, setDescription] = useState(
    () => playlistDraft?.description ?? ''
  );
  const [selectedMedia, setSelectedMedia] = useState<MediaItem[]>(
    () => playlistDraft?.selectedMedia ?? []
  );
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [imageDurationIndex, setImageDurationIndex] = useState(
    () => playlistDraft?.imageDurationIndex ?? 0
  );
  const [videoDurationIndex, setVideoDurationIndex] = useState(
    () => playlistDraft?.videoDurationIndex ?? 0
  );
  const [validationMessage, setValidationMessage] = useState('');
  const [showCreatedConfirmation, setShowCreatedConfirmation] = useState(false);
  const [step, setStep] = useState<'form' | 'editor'>('form');

  const toggleMedia = (media: MediaItem) => {
    setSelectedMedia((current) =>
      current.some((item) => item.id === media.id)
        ? current.filter((item) => item.id !== media.id)
        : [...current, media]
    );
  };

  const handleNext = () => {
    if (!name.trim()) {
      setValidationMessage('Informe o nome da playlist para continuar.');
      return;
    }

    if (selectedMedia.length === 0) {
      setValidationMessage('Adicione pelo menos uma mídia para continuar.');
      return;
    }

    setValidationMessage('');
    setStep('editor');
  };

  const handleSavePlaylist = () => {
    if (!name.trim()) {
      setValidationMessage('Informe o nome da playlist para continuar.');
      setStep('form');
      return;
    }

    addPlaylist({
      name: name.trim(),
      description: description.trim() || 'Sem descrição',
      mediaItems: selectedMedia,
      imageDuration: imageDurations[imageDurationIndex],
      videoDuration: videoDurations[videoDurationIndex],
    });
    playlistDraft = null;
    setShowCreatedConfirmation(true);
  };

  const finishPlaylistCreation = () => {
    setShowCreatedConfirmation(false);
    router.back();
  };

  if (showCreatedConfirmation) {
    return (
      <SuccessConfirmation
        title={'Playlist criada\ncom sucesso!'}
        description="A playlist foi adicionada à sua lista"
        backAccessibilityLabel="Voltar para a lista de playlists"
        onDone={finishPlaylistCreation}
      />
    );
  }

  const handleSaveDraft = () => {
    playlistDraft = {
      name,
      description,
      selectedMedia,
      imageDurationIndex,
      videoDurationIndex,
    };
    setValidationMessage('');
    Alert.alert(
      'Rascunho salvo',
      'Os dados ficarão disponíveis ao voltar para esta tela.',
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <View style={styles.container}>
      {step === 'form' ? (
        <>
          <PageHeader
            title="Nova playlist"
            onBack={() => router.back()}
            backAccessibilityLabel="Voltar para Playlists"
          />

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
        <View style={styles.field}>
          <Text style={styles.label}>
            Nome da playlist <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.nameInput}
            value={name}
            onChangeText={(value) => {
              setName(value);
              setValidationMessage('');
            }}
            placeholder="Ex.: Ofertas da semana"
            placeholderTextColor="#91a0b5"
            maxLength={50}
            accessibilityLabel="Nome da playlist"
          />
          <Text style={styles.counter}>{name.length}/50</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Descrição (opcional)</Text>
          <TextInput
            style={styles.descriptionInput}
            value={description}
            onChangeText={setDescription}
            placeholder="Descreva esta playlist"
            placeholderTextColor="#91a0b5"
            maxLength={200}
            multiline
            textAlignVertical="top"
            accessibilityLabel="Descrição opcional"
          />
          <Text style={styles.counter}>{description.length}/200</Text>
        </View>

        <View style={styles.mediaHeading}>
          <View>
            <View style={styles.labelWithInfo}>
              <Text style={styles.label}>Mídias da playlist</Text>
              <Ionicons
                name="information-circle-outline"
                size={14}
                color="#2878ef"
              />
            </View>
            <Text style={styles.selectedCount}>
              ({selectedMedia.length} selecionadas)
            </Text>
          </View>
          <Pressable
            style={styles.addMediaButton}
            onPress={() => setShowMediaPicker(true)}
            accessibilityRole="button"
            accessibilityLabel="Adicionar mídias"
          >
            <Text style={styles.addMediaText}>Adicionar mídias</Text>
          </Pressable>
        </View>

        {selectedMedia.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.mediaStrip}
          >
            {selectedMedia.map((media) => (
              <SelectedMediaCard
                key={media.id}
                media={media}
                onRemove={() => toggleMedia(media)}
              />
            ))}
          </ScrollView>
        ) : (
          <Pressable
            style={styles.emptyMedia}
            onPress={() => setShowMediaPicker(true)}
            accessibilityRole="button"
            accessibilityLabel="Selecionar mídias para a playlist"
          >
            <Ionicons name="images-outline" size={22} color="#91a0b5" />
            <Text style={styles.emptyMediaText}>
              Selecione mídias para adicionar à playlist
            </Text>
          </Pressable>
        )}

        <View style={styles.durationHeading}>
          <Text style={styles.label}>Duração de exibição</Text>
          <Ionicons
            name="information-circle-outline"
            size={14}
            color="#2878ef"
          />
        </View>
        <View style={styles.durationCard}>
          <DurationRow
            icon="image-outline"
            title="Imagens"
            value={`${imageDurations[imageDurationIndex]} segundos`}
            onPress={() =>
              setImageDurationIndex(
                (index) => (index + 1) % imageDurations.length
              )
            }
          />
          <View style={styles.divider} />
          <DurationRow
            icon="play-circle-outline"
            title="Vídeos"
            value={videoDurations[videoDurationIndex]}
            onPress={() =>
              setVideoDurationIndex(
                (index) => (index + 1) % videoDurations.length
              )
            }
          />
        </View>

        {validationMessage ? (
          <Text style={styles.validationMessage} accessibilityRole="alert">
            {validationMessage}
          </Text>
        ) : null}
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              style={styles.draftButton}
              onPress={handleSaveDraft}
              accessibilityRole="button"
              accessibilityLabel="Salvar rascunho"
            >
              <Text style={styles.draftButtonText}>Salvar rascunho</Text>
            </Pressable>
            <Pressable
              style={styles.nextButton}
              onPress={handleNext}
              accessibilityRole="button"
              accessibilityLabel="Próximo"
            >
              <Text style={styles.nextButtonText}>Próximo</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <>
          <PageHeader
            title="Editar playlist"
            onBack={() => setStep('form')}
            backAccessibilityLabel="Voltar para nova playlist"
          />
          <PlaylistEditor
            name={name}
            selectedMedia={selectedMedia}
            imageDurationIndex={imageDurationIndex}
            imageDurations={imageDurations}
            videoDuration={videoDurations[videoDurationIndex]}
            onAddMedia={() => setShowMediaPicker(true)}
            onRemoveMedia={toggleMedia}
            onReorderMedia={(fromIndex, toIndex) => {
              setSelectedMedia((current) => {
                const reordered = [...current];
                const [movedMedia] = reordered.splice(fromIndex, 1);
                reordered.splice(toIndex, 0, movedMedia);
                return reordered;
              });
            }}
            onSave={handleSavePlaylist}
          />
        </>
      )}

      <Modal
        visible={showMediaPicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMediaPicker(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Adicionar mídias</Text>
              <Pressable
                onPress={() => setShowMediaPicker(false)}
                accessibilityRole="button"
                accessibilityLabel="Fechar seleção de mídias"
              >
                <Ionicons name="close" size={22} color="#172640" />
              </Pressable>
            </View>
            <Text style={styles.modalHint}>
              Toque nas mídias que deseja incluir.
            </Text>
            <ScrollView
              style={styles.mediaOptions}
              showsVerticalScrollIndicator={false}
            >
              {mediaItems.map((media) => {
                const selected = selectedMedia.some(
                  (item) => item.id === media.id
                );

                return (
                  <Pressable
                    key={media.id}
                    style={styles.mediaOption}
                    onPress={() => toggleMedia(media)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: selected }}
                    accessibilityLabel={media.name}
                  >
                    <MediaArtwork media={media} style={styles.optionArtwork} />
                    <View style={styles.optionInfo}>
                      <Text style={styles.optionName} numberOfLines={1}>
                        {media.name}
                      </Text>
                      <Text style={styles.optionDetails}>
                        {media.type} · {media.size}
                      </Text>
                    </View>
                    <Ionicons
                      name={selected ? 'checkbox' : 'square-outline'}
                      size={22}
                      color={selected ? '#2878ef' : '#91a0b5'}
                    />
                  </Pressable>
                );
              })}
            </ScrollView>
            <Pressable
              style={styles.modalDoneButton}
              onPress={() => setShowMediaPicker(false)}
              accessibilityRole="button"
              accessibilityLabel="Concluir seleção"
            >
              <Text style={styles.modalDoneText}>Concluir</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

    </View>
  );
}

function SelectedMediaCard({
  media,
  onRemove,
}: {
  media: MediaItem;
  onRemove: () => void;
}) {
  return (
    <View style={styles.selectedMediaCard}>
      <MediaArtwork media={media} style={styles.selectedArtwork} />
      <Pressable
        style={styles.removeMediaButton}
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={`Remover ${media.name}`}
      >
        <Ionicons name="close-circle" size={20} color="#fff" />
      </Pressable>
    </View>
  );
}

function MediaArtwork({
  media,
  style,
}: {
  media: MediaItem;
  style: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.artwork, { backgroundColor: media.color }, style]}>
      {media.uri && media.type === 'Imagem' ? (
        <Image
          source={{ uri: media.uri }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          accessibilityLabel={media.name}
        />
      ) : (
        <>
          <View
            style={[styles.artworkAccent, { backgroundColor: media.accent }]}
          />
          <Text style={styles.artworkLabel} numberOfLines={2}>
            {media.artworkLabel}
          </Text>
          {media.type === 'Vídeo' ? (
            <Ionicons
              name="play-circle"
              size={17}
              color="#fff"
              style={styles.artworkIcon}
            />
          ) : null}
        </>
      )}
    </View>
  );
}

function DurationRow({
  icon,
  title,
  value,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={styles.durationRow}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}: ${value}. Alterar duração`}
    >
      <Ionicons name={icon} size={16} color="#2878ef" />
      <Text style={styles.durationTitle}>{title}</Text>
      <Text style={styles.durationValue} numberOfLines={1}>
        {value}
      </Text>
      <Ionicons name="chevron-forward" size={16} color="#91a0b5" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  scroll: {
    flex: 1,
  },
  content: {
    gap: 12,
    paddingBottom: 12,
  },
  field: {
    gap: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#40536f',
  },
  required: {
    color: '#d71920',
  },
  nameInput: {
    height: 36,
    paddingHorizontal: 9,
    borderWidth: 1,
    borderColor: '#dce8f8',
    borderRadius: 7,
    fontSize: 12,
    color: '#40536f',
  },
  descriptionInput: {
    minHeight: 58,
    paddingHorizontal: 9,
    paddingTop: 8,
    borderWidth: 1,
    borderColor: '#dce8f8',
    borderRadius: 7,
    fontSize: 12,
    color: '#40536f',
  },
  counter: {
    alignSelf: 'flex-end',
    marginTop: -2,
    fontSize: 10,
    color: '#8292a9',
  },
  mediaHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  labelWithInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  selectedCount: {
    marginTop: 2,
    fontSize: 10,
    color: '#60718a',
  },
  addMediaButton: {
    minHeight: 32,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: '#2878ef',
    borderRadius: 7,
  },
  addMediaText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2878ef',
  },
  mediaStrip: {
    gap: 8,
  },
  selectedMediaCard: {
    width: 62,
    height: 62,
    overflow: 'hidden',
    borderRadius: 8,
  },
  selectedArtwork: {
    width: 62,
    height: 62,
  },
  artwork: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  artworkAccent: {
    position: 'absolute',
    top: -15,
    right: -14,
    width: '65%',
    height: '85%',
    borderRadius: 32,
    opacity: 0.72,
    transform: [{ rotate: '25deg' }],
  },
  artworkLabel: {
    paddingHorizontal: 3,
    fontSize: 8,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
  },
  artworkIcon: {
    position: 'absolute',
    bottom: 3,
    right: 3,
  },
  removeMediaButton: {
    position: 'absolute',
    top: 2,
    right: 2,
  },
  emptyMedia: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#dce8f8',
    borderStyle: 'dashed',
    borderRadius: 8,
  },
  emptyMediaText: {
    fontSize: 11,
    color: '#8292a9',
  },
  durationHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: -7,
  },
  durationCard: {
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#dce8f8',
    borderRadius: 9,
  },
  durationRow: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  durationTitle: {
    flex: 1,
    fontSize: 11,
    color: '#40536f',
  },
  durationValue: {
    maxWidth: '48%',
    fontSize: 10,
    fontWeight: '600',
    color: '#8292a9',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#edf2f8',
  },
  validationMessage: {
    fontSize: 11,
    color: '#b42318',
  },
  footer: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 8,
  },
  draftButton: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2878ef',
    borderRadius: 8,
  },
  draftButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2878ef',
  },
  nextButton: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#0878f9',
  },
  nextButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(17, 38, 64, 0.38)',
  },
  modalCard: {
    maxHeight: '80%',
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 20,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#172640',
  },
  modalHint: {
    marginTop: 4,
    marginBottom: 10,
    fontSize: 12,
    color: '#60718a',
  },
  mediaOptions: {
    flexGrow: 0,
  },
  mediaOption: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#edf2f8',
  },
  optionArtwork: {
    width: 46,
    height: 46,
    borderRadius: 6,
  },
  optionInfo: {
    flex: 1,
  },
  optionName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#40536f',
  },
  optionDetails: {
    marginTop: 3,
    fontSize: 10,
    color: '#8292a9',
  },
  modalDoneButton: {
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    borderRadius: 8,
    backgroundColor: '#0878f9',
  },
  modalDoneText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
});
