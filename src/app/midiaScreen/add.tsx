import Ionicons from '@expo/vector-icons/Ionicons';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppButton from '@/components/app-button';
import PageHeader from '@/components/page-header';
import {
  addMediaItems,
  formatMediaSize,
  MediaItem,
  MediaType,
} from '@/hooks/use-media-library';

const sources = [
  {
    icon: 'image-outline',
    title: 'Da galeria',
    description: 'Selecione imagens ou vídeos\ndo seu dispositivo.',
  },
  {
    icon: 'camera',
    title: 'Da câmera',
    description: 'Tire uma foto ou grave um vídeo\nna hora.',
  },
  {
    icon: 'cloud-outline',
    title: 'Arquivos',
    description: 'Escolha de outros aplicativos\n(ex.: Google Drive, OneDrive).',
  },
] as const;

export default function AddMediaScreen() {
  const [isPicking, setIsPicking] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/midiaScreen');
  };

  const addSelectedMedia = (items: MediaItem[]) => {
    addMediaItems(items);
    goBack();
  };

  const runPicker = async (pickMedia: () => Promise<MediaItem[] | null>) => {
    setIsPicking(true);
    setErrorMessage('');

    try {
      const selectedItems = await pickMedia();
      if (selectedItems?.length) {
        addSelectedMedia(selectedItems);
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Não foi possível adicionar a mídia. Tente novamente.'
      );
    } finally {
      setIsPicking(false);
    }
  };

  const pickFromGallery = () =>
    runPicker(async () => {
      if (Platform.OS === 'ios') {
        const permission =
          await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
          throw new Error(
            'A permissão para acessar fotos e vídeos foi negada. Habilite-a nas configurações do dispositivo.'
          );
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        allowsMultipleSelection: true,
        quality: 1,
      });

      if (result.canceled) {
        return null;
      }

      return result.assets.map((asset) =>
        createMediaItem({
          name: asset.fileName,
          uri: asset.uri,
          size: asset.fileSize,
          mimeType: asset.mimeType,
          type: asset.type,
        })
      );
    });

  const pickFromCamera = () =>
    runPicker(async () => {
      if (Platform.OS !== 'web') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
          throw new Error(
            'A permissão para usar a câmera foi negada. Habilite-a nas configurações do dispositivo.'
          );
        }
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images', 'videos'],
        quality: 1,
      });

      if (result.canceled) {
        return null;
      }

      return result.assets.map((asset) =>
        createMediaItem({
          name: asset.fileName,
          uri: asset.uri,
          size: asset.fileSize,
          mimeType: asset.mimeType,
          type: asset.type,
        })
      );
    });

  const pickFromFiles = () =>
    runPicker(async () => {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'video/*'],
        multiple: true,
        copyToCacheDirectory: true,
        base64: false,
      });

      if (result.canceled) {
        return null;
      }

      return result.assets.map((asset) =>
        createMediaItem({
          name: asset.name,
          uri: asset.uri,
          size: asset.size,
          mimeType: asset.mimeType,
        })
      );
    });

  return (
    <View style={styles.container}>
      <PageHeader
        title="Adicionar mídia"
        onBack={goBack}
        backAccessibilityLabel="Voltar para Mídias"
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {errorMessage ? (
          <View style={styles.errorBanner} accessibilityRole="alert">
            <Ionicons name="alert-circle-outline" size={18} color="#c62828" />
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        {isPicking ? (
          <View style={styles.loading}>
            <ActivityIndicator size="small" color="#2878ef" />
            <Text style={styles.loadingText}>Aguardando seleção...</Text>
          </View>
        ) : null}

        {sources.map((source) => (
          <AppButton
            key={source.title}
            variant="source"
            title={source.title}
            description={source.description}
            icon={source.icon}
            disabled={isPicking}
            onPress={
              source.title === 'Da galeria'
                ? pickFromGallery
                : source.title === 'Da câmera'
                  ? pickFromCamera
                  : pickFromFiles
            }
            accessibilityLabel={source.title}
          />
        ))}

        <View style={styles.formatsCard}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color="#2878ef"
          />
          <View style={styles.formatsInfo}>
            <Text style={styles.formatsTitle}>Formatos suportados</Text>
            <Text style={styles.formatsText}>Imagens: JPG, PNG, WEBP</Text>
            <Text style={styles.formatsText}>
              Vídeos: MP4, MOV, AVI (até 1080p)
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

type PickableAsset = {
  name?: string | null;
  uri: string;
  size?: number;
  mimeType?: string | null;
  type?: string | null;
};

const imageExtensions = new Set(['jpg', 'jpeg', 'png', 'webp']);
const videoExtensions = new Set(['mp4', 'mov', 'avi']);

function createMediaItem(asset: PickableAsset): MediaItem {
  const mimeType = asset.mimeType?.toLowerCase() ?? '';
  const nameFromUri = asset.uri.split('/').pop()?.split('?')[0];
  const name = asset.name || nameFromUri || 'Mídia sem nome';
  const extension = name.split('.').pop()?.toLowerCase() ?? '';
  const type: MediaType | null =
    asset.type === 'image' ||
    asset.type === 'livePhoto' ||
    mimeType.startsWith('image/') ||
    imageExtensions.has(extension)
      ? 'Imagem'
      : asset.type === 'video' ||
          asset.type === 'pairedVideo' ||
          mimeType.startsWith('video/') ||
          videoExtensions.has(extension)
        ? 'Vídeo'
        : null;

  if (!type) {
    throw new Error(`Não foi possível identificar o formato de "${name}".`);
  }

  const isSupported = type === 'Imagem'
    ? imageExtensions.has(extension) ||
      ['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)
    : videoExtensions.has(extension) ||
      ['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/avi'].includes(
        mimeType
      );

  if (!isSupported) {
    throw new Error(
      `O formato de "${name}" não é compatível. Use JPG, PNG, WEBP, MP4, MOV ou AVI.`
    );
  }

  return {
    id: asset.uri,
    name,
    size: formatMediaSize(asset.size),
    type,
    icon: type === 'Imagem' ? 'image-outline' : 'videocam-outline',
    color: type === 'Imagem' ? '#3155d9' : '#344054',
    accent: type === 'Imagem' ? '#83b3ff' : '#8794a8',
    artworkLabel: type.toLocaleUpperCase('pt-BR'),
    uri: asset.uri,
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 4,
    backgroundColor: '#fff',
  },
  content: {
    paddingBottom: 24,
    gap: 12,
  },
  errorBanner: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 8,
    backgroundColor: '#fff0f0',
  },
  errorText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    color: '#b42318',
  },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 2,
  },
  loadingText: {
    fontSize: 12,
    color: '#60718a',
  },
  formatsCard: {
    minHeight: 76,
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 12,
    backgroundColor: '#f1f6fc',
  },
  formatsInfo: {
    marginLeft: 8,
  },
  formatsTitle: {
    marginBottom: 3,
    fontSize: 12,
    fontWeight: '700',
    color: '#526984',
  },
  formatsText: {
    fontSize: 11,
    lineHeight: 15,
    color: '#8292a9',
  },
});
