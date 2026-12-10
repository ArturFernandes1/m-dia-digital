import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';
import AppButton from '@/components/app-button';
import { styles } from '@/components/screen-update-success.styles';

type ScreenUpdateSuccessProps = {
  onDone: () => void;
};

export default function ScreenUpdateSuccess({
  onDone,
}: ScreenUpdateSuccessProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={onDone}
          accessibilityRole="button"
          accessibilityLabel="Voltar para minhas telas"
        >
          <Ionicons name="arrow-back" size={20} color="#111" />
        </Pressable>
      </View>

      <View style={styles.content}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark" size={54} color="#25851C" />
        </View>
        <Text style={styles.title}>
          Informações atualizadas{'\n'}com sucesso!
        </Text>
        <Text style={styles.description}>
          Os dados da tela foram salvos com sucesso
        </Text>
        <AppButton
          variant="confirm"
          title="OK"
          style={styles.okButton}
          onPress={onDone}
          accessibilityLabel="OK"
        />
      </View>
    </View>
  );
}
