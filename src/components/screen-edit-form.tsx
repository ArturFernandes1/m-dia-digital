import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { styles } from '@/components/screen-edit-form.styles';
import { ScreenData } from '@/types/screen';
import AppButton from '@/components/app-button';
import PageHeader from '@/components/page-header';

const playlists = ['Ofertas da Semana', 'Ofertas do Dia', 'Institucional'];

type ScreenEditFormProps = {
  screen: ScreenData;
  onCancel: () => void;
  onSave: (updatedScreen: ScreenData) => void;
};

export default function ScreenEditForm({
  screen,
  onCancel,
  onSave,
}: ScreenEditFormProps) {
  const [name, setName] = useState(screen.name);
  const [status, setStatus] = useState<ScreenData['status']>(screen.status);
  const [playlist, setPlaylist] = useState(screen.playlist);
  const [location, setLocation] = useState(screen.location);
  const [observations, setObservations] = useState(screen.observations);
  const [showPlaylistOptions, setShowPlaylistOptions] = useState(false);
  const [validationError, setValidationError] = useState('');

  const saveChanges = () => {
    const normalizedName = name.trim();
    if (!normalizedName) {
      setValidationError('Informe o nome da tela.');
      return;
    }

    setValidationError('');
    onSave({
      ...screen,
      name: normalizedName,
      status,
      playlist,
      location: location.trim(),
      observations: observations.trim(),
    });
  };

  return (
    <View style={styles.container}>
      <PageHeader
        title="Atualizar informações"
        subtitle="Edite os dados da tela"
        onBack={onCancel}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.field}>
          <View style={styles.labelRow}>
            <Ionicons name="desktop-outline" size={14} color="#40536F" />
            <Text style={styles.label}>Nome da tela</Text>
          </View>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            onFocus={() => setValidationError('')}
            placeholder="Nome da tela"
            placeholderTextColor="#91A0B5"
            accessibilityLabel="Nome da tela"
          />
          {validationError ? (
            <Text style={styles.validationError}>{validationError}</Text>
          ) : null}
        </View>

        <View style={styles.field}>
          <View style={styles.labelRow}>
            <Ionicons name="radio-outline" size={14} color="#40536F" />
            <Text style={styles.label}>Status da tela</Text>
          </View>
          <View style={styles.statusControl}>
            <Pressable
              style={[
                styles.statusOption,
                status === 'Online' && styles.onlineSelected,
              ]}
              onPress={() => setStatus('Online')}
              accessibilityRole="button"
              accessibilityState={{ selected: status === 'Online' }}
            >
              <View style={styles.onlineDot} />
              <Text style={[styles.statusText, styles.onlineText]}>Online</Text>
            </Pressable>
            <Pressable
              style={[
                styles.statusOption,
                status === 'Offline' && styles.offlineSelected,
              ]}
              onPress={() => setStatus('Offline')}
              accessibilityRole="button"
              accessibilityState={{ selected: status === 'Offline' }}
            >
              <View style={styles.offlineDot} />
              <Text style={styles.statusText}>Offline</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.field}>
          <View style={styles.labelRow}>
            <Ionicons name="musical-notes-outline" size={14} color="#40536F" />
            <Text style={styles.label}>Playlist vinculada</Text>
          </View>
          <Pressable
            style={[styles.input, styles.playlistPicker]}
            onPress={() => setShowPlaylistOptions((visible) => !visible)}
            accessibilityRole="button"
            accessibilityLabel={`Playlist vinculada: ${playlist}`}
          >
            <Text style={styles.playlistValue}>{playlist}</Text>
            <Ionicons
              name={showPlaylistOptions ? 'chevron-up' : 'chevron-down'}
              size={15}
              color="#62728A"
            />
          </Pressable>
          {showPlaylistOptions && (
            <View style={styles.playlistOptions}>
              {playlists.map((option) => (
                <Pressable
                  key={option}
                  style={styles.playlistOption}
                  onPress={() => {
                    setPlaylist(option);
                    setShowPlaylistOptions(false);
                  }}
                  accessibilityRole="button"
                >
                  <Text style={styles.playlistOptionText}>{option}</Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        <View style={styles.field}>
          <View style={styles.labelRow}>
            <Ionicons name="location-outline" size={14} color="#40536F" />
            <Text style={styles.label}>Localização</Text>
          </View>
          <TextInput
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholder="Ex.: Setor de caixas"
            placeholderTextColor="#91A0B5"
            accessibilityLabel="Localização"
          />
        </View>

        <View style={styles.field}>
          <View style={styles.labelRow}>
            <Ionicons name="document-text-outline" size={14} color="#40536F" />
            <Text style={styles.label}>Observações</Text>
            <Text style={styles.optional}>(opcional)</Text>
          </View>
          <TextInput
            style={[styles.input, styles.observationsInput]}
            value={observations}
            onChangeText={setObservations}
            placeholder="Adicione informações úteis"
            placeholderTextColor="#91A0B5"
            multiline
            accessibilityLabel="Observações"
          />
        </View>

        <View style={styles.buttons}>
          <AppButton
            variant="confirm"
            title="Salvar alterações"
            icon="save-outline"
            onPress={saveChanges}
            accessibilityLabel="Salvar alterações"
          />
          <AppButton
            variant="cancel"
            title="Cancelar"
            onPress={onCancel}
            accessibilityLabel="Cancelar"
          />
        </View>
      </ScrollView>
    </View>
  );
}
