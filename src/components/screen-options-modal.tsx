import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type ScreenOptionsModalProps = {
  visible: boolean;
  onClose: () => void;
  onDelete: () => void;
  onUpdate: () => void;
  onDisplay: () => void;
};

export default function ScreenOptionsModal({
  visible,
  onClose,
  onDelete,
  onUpdate,
  onDisplay,
}: ScreenOptionsModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={() => undefined}
    >
      <View style={styles.root}>
        <View style={styles.backdrop} />
        <View style={styles.sheet}>
          <Pressable
            style={styles.handle}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Fechar opções"
          />
          <Text style={styles.title}>Informação da tela</Text>
          <View style={styles.divider} />

          <Pressable
            style={styles.option}
            onPress={onDelete}
            accessibilityRole="button"
            accessibilityLabel="Deletar tela"
          >
            <Ionicons name="trash-outline" size={22} color="#FF2738" />
            <Text style={styles.optionText}>Deletar tela</Text>
          </Pressable>

          <Pressable
            style={styles.option}
            onPress={onUpdate}
            accessibilityRole="button"
            accessibilityLabel="Atualizar informações da tela"
          >
            <Ionicons name="create-outline" size={22} color="#1769FF" />
            <Text style={styles.optionText}>Atualizar info da tela</Text>
          </Pressable>

          <Pressable
            style={styles.option}
            onPress={onDisplay}
            accessibilityRole="button"
            accessibilityLabel="Exibir detalhes da tela"
          >
            <Ionicons name="desktop" size={22} color="#28B51D" />
            <Text style={styles.optionText}>Exibir tela</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
  },
  sheet: {
    minHeight:320,
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 18,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    marginBottom: 18,
    borderRadius: 2,
    backgroundColor: '#888',
  },
  title: {
    color: '#111',
    fontSize: 16,
    fontWeight: '700',
    paddingBottom: 10,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#D8D8D8',
    marginBottom: 6,
  },
  option: {
    minHeight: 39,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  optionText: {
    color: '#222',
    fontSize: 14,
  },
});
