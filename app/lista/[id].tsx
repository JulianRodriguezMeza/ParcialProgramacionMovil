import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Button, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useShoppingLists } from '@/context/shopping-lists-context';
import { Colors, CTA_BACKGROUND } from '@/constants/theme';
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


export default function ListaDetalleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getList, toggleProductPurchased, deleteList } = useShoppingLists();
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme ?? 'light'];

  const list = id ? getList(id) : undefined;
  const products = list?.products ?? [];
  const comprados = products.filter((p) => p.purchased).length;
  const total = products.length;

  const onDeleteThisList = () => {
    if (!list) return;
    promptDeleteList(list.name, () => {
      deleteList(list.id);
      router.replace('/listas');
    });
  };

  if (!list) {
    return (
      <View style={[styles.center, { backgroundColor: palette.background }]}>
        <ThemedText type="subtitle">Lista no encontrada</ThemedText>
        <Button title="Volver al inicio" onPress={() => router.replace('/')} color={CTA_BACKGROUND} />
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: palette.background }]}>
      <View style={styles.meta}>
        {list.description ? (
          <ThemedText style={styles.desc}>{list.description}</ThemedText>
        ) : null}
        <View style={[styles.counterPill, { backgroundColor: colorScheme === 'dark' ? '#2d3b42' : '#e6f6fb' }]}>
          <ThemedText type="defaultSemiBold" style={{ color: CTA_BACKGROUND }}>
            Comprados: {comprados} / {total}
          </ThemedText>
        </View>
      </View>

      <View style={styles.actions}>
        <Button
          title="Agregar producto"
          onPress={() => router.push(`/agregar-productos/${list.id}`)}
          color={CTA_BACKGROUND}
        />
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.85}
          style={styles.deleteBtn}
          onPress={onDeleteThisList}>
          <Text style={styles.deleteBtnText}>Eliminar lista</Text>
        </TouchableOpacity>
      </View>

      {products.length === 0 ? (
        <View style={styles.empty}>
          <ThemedText>Esta lista aún no tiene productos.</ThemedText>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => toggleProductPurchased(list.id, item.id)}
              style={[
                styles.productRow,
                {
                  borderColor: item.purchased ? '#2e7d32' : palette.icon,
                  backgroundColor: item.purchased
                    ? colorScheme === 'dark'
                      ? '#1b2e1f'
                      : '#e8f5e9'
                    : colorScheme === 'dark'
                      ? '#252a2e'
                      : '#fff',
                },
              ]}>
              <View style={styles.productMain}>
                <ThemedText type="defaultSemiBold" style={item.purchased ? styles.struck : undefined}>
                  {item.name}
                </ThemedText>
                <ThemedText style={styles.qty}>Cantidad: {item.quantity}</ThemedText>
                <ThemedText style={styles.cat}>{item.category}</ThemedText>
              </View>
              <View style={styles.badgeWrap}>
                <ThemedText
                  style={[
                    styles.badge,
                    { color: item.purchased ? '#2e7d32' : CTA_BACKGROUND },
                  ]}>
                  {item.purchased ? 'Comprado' : 'Pendiente'}
                </ThemedText>
                <ThemedText style={styles.tapHint}>Toca para cambiar</ThemedText>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    padding: 24,
  },
  meta: {
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 10,
  },
  desc: {
    opacity: 0.9,
  },
  counterPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  actions: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  deleteBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#c62828',
    backgroundColor: 'transparent',
  },
  deleteBtnText: {
    color: '#c62828',
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
    gap: 10,
  },
  productRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  productMain: {
    flex: 1,
    gap: 4,
  },
  qty: {
    fontSize: 14,
    opacity: 0.85,
  },
  cat: {
    fontSize: 13,
    opacity: 0.7,
  },
  struck: {
    textDecorationLine: 'line-through',
    opacity: 0.75,
  },
  badgeWrap: {
    alignItems: 'flex-end',
    gap: 4,
  },
  badge: {
    fontWeight: '700',
    fontSize: 14,
  },
  tapHint: {
    fontSize: 11,
    opacity: 0.6,
  },
  empty: {
    padding: 24,
    alignItems: 'center',
  },
});
