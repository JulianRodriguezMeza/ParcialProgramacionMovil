import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Alert, FlatList, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useShoppingLists } from '@/context/shopping-lists-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

function promptDeleteList(name: string, onConfirm: () => void) {
  const msg = `¿Borrar "${name}" y todos sus productos?`;
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.confirm(msg)) {
      onConfirm();
    }
    return;
  }
  Alert.alert('Eliminar lista', msg, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Eliminar', style: 'destructive', onPress: onConfirm },
  ]);
}

/**
 * FlatList de listas; tocar el contenido abre el detalle; el icono elimina con confirmación.
 */
export default function ListasScreen() {
  const router = useRouter();
  const { lists, deleteList } = useShoppingLists();
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.root, { backgroundColor: palette.background }]}>
      {lists.length === 0 ? (
        <View style={styles.empty}>
          <ThemedText type="subtitle">Aún no hay listas</ThemedText>
          <ThemedText style={styles.emptyHint}>Crea una desde la pantalla de inicio.</ThemedText>
        </View>
      ) : (
        <FlatList
          data={lists}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const total = item.products.length;
            const done = item.products.filter((p) => p.purchased).length;
            return (
              <View
                style={[
                  styles.row,
                  {
                    borderColor: palette.icon,
                    backgroundColor: colorScheme === 'dark' ? '#252a2e' : '#fff',
                  },
                ]}>
                <TouchableOpacity
                  activeOpacity={0.88}
                  style={styles.rowMain}
                  onPress={() => router.push(`/lista/${item.id}`)}>
                  <ThemedText type="defaultSemiBold" style={styles.rowTitle}>
                    {item.name}
                  </ThemedText>
                  {item.description ? (
                    <ThemedText style={styles.rowDesc} numberOfLines={2}>
                      {item.description}
                    </ThemedText>
                  ) : null}
                  <ThemedText style={styles.rowMeta}>
                    {done} de {total} comprados · {total} productos
                  </ThemedText>
                </TouchableOpacity>
                <TouchableOpacity
                  accessibilityLabel="Eliminar lista"
                  accessibilityRole="button"
                  hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                  style={styles.deleteHit}
                  onPress={() => promptDeleteList(item.name, () => deleteList(item.id))}>
                  <Ionicons name="trash-outline" size={24} color="#ef5350" />
                </TouchableOpacity>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 12,
    paddingLeft: 16,
    paddingRight: 8,
    gap: 8,
  },
  rowMain: {
    flex: 1,
    minWidth: 0,
  },
  deleteHit: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  rowTitle: {
    fontSize: 17,
  },
  rowDesc: {
    marginTop: 6,
    opacity: 0.85,
  },
  rowMeta: {
    marginTop: 10,
    fontSize: 13,
    opacity: 0.75,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 8,
  },
  emptyHint: {
    textAlign: 'center',
    opacity: 0.8,
  },
});
