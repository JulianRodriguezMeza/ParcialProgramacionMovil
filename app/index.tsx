import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, CTA_BACKGROUND } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const palette = Colors[colorScheme ?? 'light'];
  const hintMuted = colorScheme === 'dark' ? '#a8b0b8' : '#5c6570';

  return (
    <View style={[styles.root, { backgroundColor: palette.background }]}>
      <View style={styles.headerBlock}>
        <ThemedText type="title" style={styles.title}>
          Lista de compras inteligente
        </ThemedText>
        <View style={styles.logoWrap}>
          <Image
            source={require('@/assets/images/icon.png')}
            style={styles.companyLogo}
            contentFit="contain"
            accessibilityLabel="Logo CompraFácil"
          />
          <Text style={[styles.companyName, { color: CTA_BACKGROUND }]}>CompraFácil</Text>
        </View>
      </View>

      <View style={styles.cards}>
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.85}
          style={[
            styles.card,
            {
              borderColor: CTA_BACKGROUND,
              backgroundColor: colorScheme === 'dark' ? '#1e2a30' : '#f0f9fc',
            },
          ]}
          onPress={() => router.push('/crear-lista')}>
          <Text style={[styles.cardTitle, { color: CTA_BACKGROUND }]}>Crear lista</Text>
          <ThemedText style={[styles.cardHint, { color: hintMuted }]}>
            Nombre, descripción y luego agrega productos.
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.85}
          style={[
            styles.card,
            {
              borderColor: colorScheme === 'dark' ? '#4a5560' : '#c5cad0',
              backgroundColor: colorScheme === 'dark' ? '#25292e' : '#f4f4f5',
            },
          ]}
          onPress={() => router.push('/listas')}>
          <Text style={[styles.cardTitle, { color: palette.text }]}>Ver listas</Text>
          <ThemedText style={[styles.cardHint, { color: hintMuted }]}>
            Revisa listas guardadas y su progreso.
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  headerBlock: {
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    marginBottom: 16,
    textAlign: 'center',
    width: '100%',
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyLogo: {
    width: 88,
    height: 88,
    borderRadius: 20,
    marginBottom: 8,
  },
  companyName: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  cards: {
    flex: 1,
    gap: 16,
    justifyContent: 'center',
  },
  card: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 20,
    minHeight: 100,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  cardHint: {
    fontSize: 15,
  },
});
