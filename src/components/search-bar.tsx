import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

type SearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  accessibilityLabel?: string;
  onClear?: () => void;
};

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Buscar',
  accessibilityLabel = 'Pesquisar',
  onClear,
}: SearchBarProps) {
  return (
    <View style={styles.searchBox}>
      <TextInput
        style={styles.searchInput}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        accessibilityLabel={accessibilityLabel}
      />
      {value.length > 0 && onClear ? (
        <Pressable
          onPress={onClear}
          accessibilityRole="button"
          accessibilityLabel="Limpar busca"
        >
          <Ionicons name="close-circle" size={18} color="#999" />
        </Pressable>
      ) : (
        <Ionicons name="search-outline" size={16} color="#333" />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 4,
    marginBottom: 13,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    padding: 0,
    fontSize: 14,
    color: '#111',
    outlineWidth: 0,
    outlineColor: 'transparent',
    backgroundColor: 'transparent',
  },
});
