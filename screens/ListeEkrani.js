import { Button, StyleSheet, Text, View } from 'react-native';

export default function ListeEkrani({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Liste ekranı</Text>
      <Button title="Detaya git" onPress={() => navigation.navigate('Detay')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
