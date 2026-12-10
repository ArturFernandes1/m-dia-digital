import Ionicons from '@expo/vector-icons/Ionicons';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppButton from '@/components/app-button';
import PageHeader from '@/components/page-header';

type ScreenDeleteConfirmationProps = {
  screenName: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ScreenDeleteConfirmation({
  screenName,
  onCancel,
  onConfirm,
}: ScreenDeleteConfirmationProps) {
  return (
    <View style={styles.container}>
      <PageHeader title="Deletar tela" onBack={onCancel} />

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Ionicons name="trash-outline" size={46} color="#F20D16" />
        </View>

        <Text style={styles.title}>
          Deseja realmente deletar{'\n'}esta tela?
        </Text>
        <Text style={styles.description}>
          {`"${screenName}" será removida da sua lista.`}
        </Text>
        <Text style={styles.warning}>Essa ação não pode ser desfeita</Text>

        <View style={styles.buttons}>
          <AppButton
            variant="confirm"
            title="Sim, deletar"
            onPress={onConfirm}
            accessibilityLabel="Sim, deletar"
          />
          <AppButton
            variant="cancel"
            title="Cancelar"
            onPress={onCancel}
            accessibilityLabel="Cancelar"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 16,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 24,
  },
  iconCircle: {
    width: 86,
    height: 86,
    marginBottom: 8,
    borderRadius: 43,
    backgroundColor: '#FBE0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '700',
    color: '#111',
  },
  description: {
    marginTop: 5,
    textAlign: 'center',
    fontSize: 14,
    color: '#333',
  },
  warning: {
    marginTop: 4,
    textAlign: 'center',
    fontSize: 12,
    color: '#333',
  },
  buttons: {
    width: '74%',
    maxWidth: 320,
    marginTop: 18,
    gap: 10,
  },
});
