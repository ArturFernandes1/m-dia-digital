import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

type AppButtonVariant =
  | 'confirm'
  | 'cancel'
  | 'source'
  | 'chip'
  | 'icon';

type AppButtonProps = {
  variant: AppButtonVariant;
  title?: string;
  description?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  trailingIcon?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  selected?: boolean;
  disabled?: boolean;
  accessibilityLabel: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function AppButton({
  variant,
  title,
  description,
  icon,
  trailingIcon,
  iconColor = '#2878ef',
  selected = false,
  disabled = false,
  accessibilityLabel,
  onPress,
  style,
}: AppButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        variant === 'chip' && selected && styles.chipSelected,
        pressed && styles.pressed,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
    >
      {icon && variant === 'source' ? (
        <View style={styles.sourceIcon}>
          <Ionicons name={icon} size={25} color={iconColor} />
        </View>
      ) : icon ? (
        <Ionicons
          name={icon}
          size={18}
          color={
            variant === 'confirm' ||
            (variant === 'chip' && selected)
              ? '#fff'
              : iconColor
          }
        />
      ) : null}

      {(title || description) && (
        <View style={variant === 'source' ? styles.sourceInfo : undefined}>
          {title && (
            <Text
              style={[
                variant === 'source' && styles.sourceTitle,
                variant === 'confirm' && styles.confirmTitle,
                variant === 'cancel' && styles.cancelTitle,
                variant === 'chip' && styles.chipTitle,
                variant === 'chip' && selected && styles.chipTitleSelected,
              ]}
            >
              {title}
            </Text>
          )}
          {description && (
            <Text style={styles.sourceDescription}>{description}</Text>
          )}
        </View>
      )}

      {trailingIcon && (
        <Ionicons name={trailingIcon} size={18} color="#9aabc1" />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  confirm: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
    gap: 8,
    borderRadius: 3,
    backgroundColor: '#D71920',
  },
  cancel: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 3,
    backgroundColor: '#fff',
  },
  source: {
    minHeight: 88,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#dce8f8',
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  sourceIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    backgroundColor: '#eaf2ff',
  },
  sourceInfo: {
    flex: 1,
    marginLeft: 12,
  },
  sourceTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#40536f',
  },
  sourceDescription: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 16,
    color: '#8292a9',
  },
  confirmTitle: {
    fontSize: 14,
    color: '#fff',
  },
  cancelTitle: {
    fontSize: 14,
    color: '#222',
  },
  chip: {
    minWidth: 66,
    height: 32,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#f1f5fb',
  },
  chipSelected: {
    backgroundColor: '#2878ef',
  },
  chipTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#52647d',
  },
  chipTitleSelected: {
    color: '#fff',
  },
  icon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e3eaf3',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  pressed: {
    opacity: 0.78,
  },
  disabled: {
    opacity: 0.55,
  },
});
