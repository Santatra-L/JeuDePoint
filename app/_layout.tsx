import { COLORS } from '@/utils/game';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';


export default function RootLayout() {
  return (
    <View style={styles.root}>
      <StatusBar style="dark" backgroundColor={COLORS.bg} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.surface },
          headerTitleStyle: {
            fontSize: 14,
            fontWeight: '500',
            letterSpacing: 1,
          },
          headerShadowVisible: false,
          headerTitle: 'Le Jeu des Points',
          contentStyle: { backgroundColor: COLORS.bg },
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});
