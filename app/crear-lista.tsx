import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useShoppingLists } from '@/context/shopping-lists-context';
import { Colors, CTA_BACKGROUND } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

/**
 * Formulario controlado con useState; validación mínima antes de navegar con parámetro implícito (id en ruta siguiente).
 */
export default function CrearListaScreen() {
  const router = useRouter();
  const { createList } = useShoppingLists();
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme ?? 'light'];

  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const onSubmit = () => {
    const n = nombre.trim();
    if (!n) {
      Alert.alert('Falta el nombre', 'Escribe un nombre para la lista.');
      return;
    }
    const id = createList(n, descripcion.trim());
    router.replace(`/agregar-productos/${id}`);
  };

  const inputStyle = [
    styles.input,
    {
      color: palette.text,
      borderColor: palette.icon,
      backgroundColor: colorScheme === 'dark' ? '#2b3033' : '#fff',
    },
  ];

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: palette.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ThemedText style={styles.label}>Nombre de la lista</ThemedText>
        <TextInput
          value={nombre}
          onChangeText={setNombre}
          placeholder="Ej: Compra del sábado"
          placeholderTextColor={palette.icon}
          style={inputStyle}
        />

        <ThemedText style={styles.label}>Descripción</ThemedText>
        <TextInput
          value={descripcion}
          onChangeText={setDescripcion}
          placeholder="Notas u objetivo de la compra"
          placeholderTextColor={palette.icon}
          style={[inputStyle, styles.multiline]}
          multiline
        />

        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.9}
          style={[styles.cta, { backgroundColor: CTA_BACKGROUND }]}
          onPress={onSubmit}>
          <ThemedText style={styles.ctaText}>Guardar y agregar productos</ThemedText>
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
    gap: 8,
    flexGrow: 1,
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
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  cta: {
    marginTop: 28,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
