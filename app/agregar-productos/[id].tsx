import { Picker } from '@react-native-picker/picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useShoppingLists } from '@/context/shopping-lists-context';
import { PRODUCT_CATEGORIES } from '@/constants/product-categories';
import { Colors, CTA_BACKGROUND } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';


export default function AgregarProductosScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getList, addProduct } = useShoppingLists();
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme ?? 'light'];

  const list = id ? getList(id) : undefined;

  const [nombre, setNombre] = useState('');
  const [cantidadTexto, setCantidadTexto] = useState('1');
  const [categoria, setCategoria] = useState<string>(PRODUCT_CATEGORIES[0]);

  const onAdd = () => {
    if (!id || !list) {
      Alert.alert('Error', 'Lista no válida.');
      return;
    }
    const name = nombre.trim();
    if (!name) {
      Alert.alert('Producto', 'Escribe el nombre del producto.');
      return;
    }
    const qty = parseInt(cantidadTexto, 10);
    if (Number.isNaN(qty) || qty < 1) {
      Alert.alert('Cantidad', 'Usa un número entero mayor o igual a 1.');
      return;
    }
    addProduct(id, { name, quantity: qty, category: categoria });
    setNombre('');
    setCantidadTexto('1');
  };

  const inputStyle = [
    styles.input,
    {
      color: palette.text,
      borderColor: palette.icon,
      backgroundColor: colorScheme === 'dark' ? '#2b3033' : '#fff',
    },
  ];

  if (!list) {
    return (
      <View style={[styles.center, { backgroundColor: palette.background }]}>
        <ThemedText type="subtitle">Lista no encontrada</ThemedText>
        <TouchableOpacity style={[styles.cta, { backgroundColor: CTA_BACKGROUND }]} onPress={() => router.replace('/')}>
          <ThemedText style={styles.ctaText}>Ir al inicio</ThemedText>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: palette.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ThemedText type="subtitle" style={styles.listName}>
          {list.name}
        </ThemedText>

        <ThemedText style={styles.label}>Nombre del producto</ThemedText>
        <TextInput
          value={nombre}
          onChangeText={setNombre}
          placeholder="Ej: Leche deslactosada"
          placeholderTextColor={palette.icon}
          style={inputStyle}
        />

        <ThemedText style={styles.label}>Cantidad</ThemedText>
        <TextInput
          value={cantidadTexto}
          onChangeText={setCantidadTexto}
          keyboardType="number-pad"
          placeholder="1"
          placeholderTextColor={palette.icon}
          style={inputStyle}
        />

        <ThemedText style={styles.label}>Categoría</ThemedText>
        <View
          style={[
            styles.pickerShell,
            {
              borderColor: palette.icon,
              backgroundColor: colorScheme === 'dark' ? '#2b3033' : '#fff',
            },
          ]}>
          <Picker
            selectedValue={categoria}
            onValueChange={(v) => setCategoria(String(v))}
            dropdownIconColor={palette.text}
            style={styles.picker}
            itemStyle={Platform.OS === 'ios' ? { color: palette.text } : undefined}>
            {PRODUCT_CATEGORIES.map((c) => (
              <Picker.Item key={c} label={c} value={c} />
            ))}
          </Picker>
        </View>

        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.9}
          style={[styles.cta, { backgroundColor: CTA_BACKGROUND }]}
          onPress={onAdd}>
          <ThemedText style={styles.ctaText}>Añadir a la lista</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondary}
          onPress={() => router.push(`/lista/${id}`)}
          activeOpacity={0.85}>
          <ThemedText style={{ color: CTA_BACKGROUND, fontWeight: '600' }}>Ver productos de esta lista</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scroll: {
    padding: 20,
    paddingBottom: 32,
    gap: 6,
  },
  listName: {
    marginBottom: 8,
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  pickerShell: {
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 4,
  },
  picker: {
    width: '100%',
  },
  cta: {
    marginTop: 24,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  secondary: {
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 8,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
  },
});
