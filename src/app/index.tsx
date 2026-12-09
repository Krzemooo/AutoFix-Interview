import { StyleSheet, Text, View } from 'react-native';

// Placeholder until the home screen is designed (see design/ and .ai/skills/design-first).
export default function Index() {
  return (
    <View style={styles.container}>
      <Text>AutoFix</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
