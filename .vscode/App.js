import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Olá, mundo do React Native com Expo! 👋</Text>
      <Text style={styles.subtexto}>Meu primeiro app: MeuApp 🚀</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },
  texto: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtexto: {
    color: '#aaa',
    fontSize: 16,
    marginTop: 10,
  },
});
