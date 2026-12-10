import { useSyncExternalStore } from 'react';
import type { MediaItem } from '@/hooks/use-media-library';

export type Playlist = {
  id: number;
  name: string;
  description: string;
  mediaItems: MediaItem[];
  mediaCount: number;
  imageDuration: number;
  videoDuration: string;
  screenCount: number;
  status: 'Ativa' | 'Nova';
};

let playlists: Playlist[] = [
  {
    id: 1,
    name: 'Ofertas da semana',
    description: 'Conteúdos promocionais da semana',
    mediaItems: [],
    mediaCount: 5,
    imageDuration: 10,
    videoDuration: 'Reproduzir até o fim',
    screenCount: 1,
    status: 'Ativa',
  },
  {
    id: 2,
    name: 'Ofertas da semana',
    description: 'Conteúdos promocionais da semana',
    mediaItems: [],
    mediaCount: 7,
    imageDuration: 10,
    videoDuration: 'Reproduzir até o fim',
    screenCount: 3,
    status: 'Ativa',
  },
  {
    id: 3,
    name: 'Ofertas da semana',
    description: 'Conteúdos promocionais da semana',
    mediaItems: [],
    mediaCount: 5,
    imageDuration: 10,
    videoDuration: 'Reproduzir até o fim',
    screenCount: 5,
    status: 'Ativa',
  },
  {
    id: 4,
    name: 'Ofertas da semana',
    description: 'Conteúdos promocionais da semana',
    mediaItems: [],
    mediaCount: 4,
    imageDuration: 10,
    videoDuration: 'Reproduzir até o fim',
    screenCount: 3,
    status: 'Ativa',
  },
];

const listeners = new Set<() => void>();
let nextPlaylistId = 5;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return playlists;
}

export function usePlaylistLibrary() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function addPlaylist(
  playlist: Omit<Playlist, 'id' | 'status' | 'screenCount' | 'mediaCount'>
) {
  playlists = [
    {
      ...playlist,
      id: nextPlaylistId++,
      mediaCount: playlist.mediaItems.length,
      screenCount: 0,
      status: 'Nova',
    },
    ...playlists,
  ];
  listeners.forEach((listener) => listener());
}
