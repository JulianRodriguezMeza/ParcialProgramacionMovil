import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ThemedText type="title" style={styles.heading}>
          Modal
        </ThemedText>

        <View style={styles.list}>
          <ThemedText type="defaultSemiBold" style={styles.item}>
            Stack — presentation: &apos;modal&apos;
          </ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.item}>
            Parámetros — lista/[id] · agregar-productos/[id] · useLocalSearchParams
          </ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.item}>
            Picker — categoría del producto
          </ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.item}>
            Button · TouchableOpacity
          </ThemedText>
        </View>

        <Link href="/" dismissTo style={styles.link}>
          <ThemedText type="link">Cerrar</ThemedText>
        </Link>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 8,
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    marginBottom: 20,
  },
  list: {
    gap: 14,
  },
  item: {
    lineHeight: 22,
  },
  link: {
    marginTop: 28,
    paddingVertical: 12,
  },
});
