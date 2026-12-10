import ScreenOptionsModal from '@/components/screen-options-modal';
import ScreenDeleteConfirmation from '@/components/screen-delete-confirmation';
import ScreenDeleteSuccess from '@/components/screen-delete-success';
import ScreenListItem from '@/components/screen-list-item';
import ScreenEditForm from '@/components/screen-edit-form';
import ScreenUpdateSuccess from '@/components/screen-update-success';
import ScreenDetails from '@/components/screen-details';
import SearchBar from '@/components/search-bar';
import PageHeader from '@/components/page-header';
import { initialScreens } from '@/constants/screens';
import { ScreenData } from '@/types/screen';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

export default function Screen() {
  const [busca, setBusca] = useState('');
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [telas, setTelas] = useState(initialScreens);
  const [telaNoMenu, setTelaNoMenu] = useState<ScreenData | null>(null);
  const [telaParaExcluir, setTelaParaExcluir] = useState<ScreenData | null>(null);
  const [telaParaEditar, setTelaParaEditar] = useState<ScreenData | null>(null);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [showUpdateSuccess, setShowUpdateSuccess] = useState(false);
  const [telaParaExibir, setTelaParaExibir] = useState<ScreenData | null>(null);

  const telasFiltradas = telas.filter((tela) =>
    tela.name.toLowerCase().includes(busca.toLowerCase())
  );

  if (showDeleteSuccess) {
    return (
      <ScreenDeleteSuccess onDone={() => setShowDeleteSuccess(false)} />
    );
  }

  if (showUpdateSuccess) {
    return (
      <ScreenUpdateSuccess onDone={() => setShowUpdateSuccess(false)} />
    );
  }

  if (telaParaExibir) {
    return (
      <ScreenDetails
        screen={telaParaExibir}
        onBack={() => setTelaParaExibir(null)}
      />
    );
  }

  if (telaParaEditar) {
    return (
      <ScreenEditForm
        screen={telaParaEditar}
        onCancel={() => setTelaParaEditar(null)}
        onSave={(updatedScreen) => {
          setTelas((currentTelas) =>
            currentTelas.map((tela) =>
              tela.id === updatedScreen.id ? updatedScreen : tela
            )
          );
          setTelaParaEditar(null);
          setShowUpdateSuccess(true);
        }}
      />
    );
  }

  if (telaParaExcluir) {
    return (
      <ScreenDeleteConfirmation
        screenName={telaParaExcluir.name}
        onCancel={() => setTelaParaExcluir(null)}
        onConfirm={() => {
          setTelas((currentTelas) =>
            currentTelas.filter((tela) => tela.id !== telaParaExcluir.id)
          );
          setTelaParaExcluir(null);
          setTelaNoMenu(null);
          setShowDeleteSuccess(true);
        }}
      />
    );
  }

  return (
    <View style={styles.container}>

      <PageHeader
        title="Minhas Telas"
        subtitle="Gerencie suas telas e dispositivos"
        onBack={() => router.back()}
      />

      {/* BUSCA */}
      <SearchBar value={busca} onChangeText={setBusca} />

      {/* LISTA DE TELAS */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {telasFiltradas.map((tela) => (
          <ScreenListItem
            key={tela.id}
            screen={tela}
            onOptionsPress={() => {
              setTelaNoMenu(tela);
              setShowOptionsModal(true);
            }}
            onOpen={() => setTelaParaExibir(tela)}
          />
        ))}
      </ScrollView>

      <ScreenOptionsModal
        visible={showOptionsModal}
        onClose={() => {
          setShowOptionsModal(false);
          setTelaNoMenu(null);
        }}
        onDelete={() => {
          setShowOptionsModal(false);
          setTelaParaExcluir(telaNoMenu);
          setTelaNoMenu(null);
        }}
        onUpdate={() => {
          setShowOptionsModal(false);
          setTelaParaEditar(telaNoMenu);
          setTelaNoMenu(null);
        }}
        onDisplay={() => {
          setShowOptionsModal(false);
          setTelaParaExibir(telaNoMenu);
          setTelaNoMenu(null);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 24,
    backgroundColor: '#fff',
  },

  list: {
    paddingBottom: 30,
    gap: 8,
  },

});