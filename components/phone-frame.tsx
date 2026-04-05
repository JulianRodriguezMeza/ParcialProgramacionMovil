import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  children: React.ReactNode;
};

/**
 * Web: silueta de smartphone (carcasa, bisel negro, isla superior, barra de inicio).
 * Sin barra de marca duplicada: el logo va en la pantalla de inicio.
 */
export function PhoneFrame({ children }: Props) {
  const colorScheme = useColorScheme();
  const scheme = colorScheme === 'dark' ? 'dark' : 'light';
  const bg = Colors[scheme].background;

  if (Platform.OS === 'web') {
    return (
      <SafeAreaProvider>
        <View style={styles.webOuter}>
          <View style={styles.phoneBody}>
            <View style={styles.btnVolume} />
            <View style={styles.btnPower} />

            <View style={styles.frontGlass}>
              <View style={styles.bezelBlack}>
                <View style={styles.topBar}>
                  <View style={styles.earpiece} />
                  <View style={styles.frontCam} />
                </View>
                <View style={styles.islandRow}>
                  <View style={styles.dynamicIsland} />
                </View>

                <View style={[styles.screen, { backgroundColor: bg }]}>
                  <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
                    {children}
                  </SafeAreaView>
                </View>

                <View style={styles.bottomBar}>
                  <View style={styles.homeIndicator} />
                </View>
              </View>
            </View>
          </View>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.nativeRoot, { backgroundColor: bg }]} edges={['top', 'left', 'right']}>
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  webOuter: {
    flex: 1,
    backgroundColor: '#121214',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    minHeight: '100%' as unknown as number,
  },
  phoneBody: {
    width: 358,
    maxWidth: '100%' as unknown as number,
    height: 720,
    maxHeight: '90vh' as unknown as number,
    borderRadius: 44,
    backgroundColor: '#2d2d2f',
    padding: 7,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 14,
    borderWidth: 1,
    borderColor: '#1a1a1b',
  },
  btnVolume: {
    position: 'absolute',
    left: -3,
    top: 120,
    width: 4,
    height: 72,
    backgroundColor: '#3d3d40',
    borderRadius: 2,
    zIndex: 2,
  },
  btnPower: {
    position: 'absolute',
    right: -3,
    top: 168,
    width: 4,
    height: 88,
    backgroundColor: '#3d3d40',
    borderRadius: 2,
    zIndex: 2,
  },
  frontGlass: {
    flex: 1,
    borderRadius: 38,
    overflow: 'hidden',
    backgroundColor: '#0a0a0a',
  },
  bezelBlack: {
    flex: 1,
    backgroundColor: '#000',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    paddingBottom: 4,
    gap: 8,
    backgroundColor: '#000',
  },
  earpiece: {
    width: 48,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#1f1f1f',
  },
  frontCam: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0d1a24',
    borderWidth: 1,
    borderColor: '#2a3a45',
  },
  islandRow: {
    alignItems: 'center',
    paddingBottom: 8,
    backgroundColor: '#000',
  },
  dynamicIsland: {
    width: 108,
    height: 30,
    borderRadius: 18,
    backgroundColor: '#0d0d0d',
    borderWidth: 1,
    borderColor: '#222',
  },
  screen: {
    flex: 1,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
  },
  safe: {
    flex: 1,
  },
  bottomBar: {
    height: 22,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 6,
  },
  homeIndicator: {
    width: 128,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  nativeRoot: {
    flex: 1,
  },
});
