import { useSyncExternalStore } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';

export type MediaType = 'Imagem' | 'Vídeo';

export type MediaItem = {
  id: string;
  name: string;
  size: string;
  type: MediaType;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  accent: string;
  artworkLabel: string;
  uri?: string;
};

const initialMediaItems: MediaItem[] = [
  {
    id: 'sample-offers',
    name: 'Ofertas da semana.jpg',
    size: '2,4 MB',
    type: 'Imagem',
    icon: 'pricetag',
    color: '#cf292e',
    accent: '#f6c745',
    artworkLabel: 'OFERTAS',
  },
  {
    id: 'sample-launch',
    name: 'Lançamento.mp4',
    size: '12,8 MB',
    type: 'Vídeo',
    icon: 'shirt',
    color: '#342d2a',
    accent: '#6389a4',
    artworkLabel: 'LANÇAMENTO',
  },
  {
    id: 'sample-market',
    name: 'Supermercado.jpg',
    size: '1,8 MB',
    type: 'Imagem',
    icon: 'basket',
    color: '#488a4e',
    accent: '#f0ce72',
    artworkLabel: 'FRESQUINHOS',
  },
  {
    id: 'sample-promo',
    name: 'Promoção.mp4',
    size: '8,6 MB',
    type: 'Vídeo',
    icon: 'gift',
    color: '#a8433c',
    accent: '#e9b6a7',
    artworkLabel: 'PROMOÇÃO',
  },
];

let mediaItems = initialMediaItems;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return mediaItems;
}

export function useMediaLibrary() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function addMediaItems(newItems: MediaItem[]) {
  const existingUris = new Set(
    mediaItems.flatMap((item) => (item.uri ? [item.uri] : []))
  );
  const uniqueItems = newItems.filter((item) => {
    const uri = item.uri ?? item.id;
    if (existingUris.has(uri)) {
      return false;
    }

    existingUris.add(uri);
    return true;
  });

  if (uniqueItems.length === 0) {
    return;
  }

  mediaItems = [
    ...uniqueItems,
    ...mediaItems,
  ];
  listeners.forEach((listener) => listener());
}

export function formatMediaSize(bytes?: number) {
  if (bytes === undefined || !Number.isFinite(bytes)) {
    return 'Tamanho indisponível';
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  const units = ['KB', 'MB', 'GB'];
  let size = bytes / 1024;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }

  const formattedSize = new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: 1,
  }).format(size);

  return `${formattedSize} ${units[unitIndex]}`;
}
