import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import AppButton from '@/components/app-button';
import PageHeader from '@/components/page-header';

export default function NewScreen() {
  const [nome, setNome] = useState('');
  const [local, setLocal] = useState('');
  const [playlist, setPlaylist] = useState('');
  const [codigo, setCodigo] = useState('');

  const handleCreate = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <PageHeader
        title="Nova Tela"
        subtitle="Preencha os dados para cadastrar"
        onBack={() => router.back()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.form}
      >
        <View style={styles.field}>
          <Text style={styles.label}>
            Nome da tela
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ex: Loja Corrente"
            placeholderTextColor="#999"
            value={nome}
            onChangeText={setNome}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>
            Local
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ex: Entrada principal"
            placeholderTextColor="#999"
            value={local}
            onChangeText={setLocal}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>
            Playlist
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ex: Ofertas da Semana"
            placeholderTextColor="#999"
            value={playlist}
            onChangeText={setPlaylist}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>
            Código do dispositivo
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Digite o código exibido na TV"
            placeholderTextColor="#999"
            value={codigo}
            onChangeText={setCodigo}
            autoCapitalize="characters"
          />
        </View>

        <AppButton
          variant="confirm"
          title="Criar Tela"
          onPress={handleCreate}
          accessibilityLabel="Criar Tela"
          style={styles.submitButton}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 40,
    backgroundColor: '#fff',
  },

  form: {
    paddingBottom: 30,
    gap: 18,
  },

  field: {
    gap: 6,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },

  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#111',
  },

  submitButton: {
    marginTop: 10,
  },
});
