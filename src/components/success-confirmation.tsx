import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, Text, View } from 'react-native';
import AppButton from '@/components/app-button';
import { styles } from '@/components/success-confirmation.styles';

type SuccessConfirmationProps = {
  title: string;
  description: string;
  backAccessibilityLabel: string;
  onDone: () => void;
};

export default function SuccessConfirmation({
  title,
  description,
  backAccessibilityLabel,
  onDone,
}: SuccessConfirmationProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={onDone}
          accessibilityRole="button"
          accessibilityLabel={backAccessibilityLabel}
        >
          <Ionicons name="arrow-back" size={20} color="#111" />
        </Pressable>
      </View>

      <View style={styles.content}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark" size={54} color="#25851C" />
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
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
