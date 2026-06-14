/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

// Componentes e hooks vindos do núcleo do React Native:
// - StatusBar: controla a barra de status do celular (cor do texto/ícones)
// - StyleSheet: cria objetos de estilo otimizados (parecido com CSS)
// - Text: exibe texto na tela
// - useColorScheme: hook que informa se o sistema está em modo claro ou escuro
// - View: o componente de "container" mais básico (equivalente a uma <div>)
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';

// SafeAreaProvider/useSafeAreaInsets: lidam com as "áreas seguras" da tela,
// ou seja, espaços que não devem ter conteúdo por causa de notch, câmera
// frontal, barra de status, gestos do sistema etc.
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Componente principal do aplicativo — é ele que é exportado e renderizado
// quando o app inicia (ver index.js).
function App() {
  // useColorScheme() retorna 'dark', 'light' ou null/undefined.
  // Aqui comparamos com 'dark' para obter um booleano simples.
  const isDarkMode = useColorScheme() === 'dark';

  return (
    // SafeAreaProvider precisa envolver toda a árvore de componentes para
    // que o hook useSafeAreaInsets (usado em AppContent) funcione.
    <SafeAreaProvider>
      {/* SafeAreaProvider envolve a árvore de componentes para lidar com
          as áreas seguras da tela (notch, barra de status, gestos etc.).
          Ajusta a cor do texto/ícones da barra de status conforme o tema:
          - 'light-content' -> ícones claros (para fundos escuros)
          - 'dark-content'  -> ícones escuros (para fundos claros) */}
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      {/* Componente filho que realmente desenha o conteúdo da tela */}
      <AppContent />
    </SafeAreaProvider>
  );
}

// Componente que desenha o conteúdo da tela.
function AppContent() {
  return (
    // View ocupando toda a tela (flex: 1, definido em "styles" abaixo)
    <View style={styles.container}>
      {/* Texto simples exibido no centro da tela */}
      <Text style={styles.helloText}>Hello World</Text>
    </View>
  );
}

// StyleSheet.create gera estilos otimizados (parecido com CSS-in-JS).
const styles = StyleSheet.create({
  container: {
    // flex: 1 faz o componente ocupar todo o espaço disponível do pai —
    // neste caso, a tela inteira do dispositivo.
    flex: 1,
    // Centraliza o conteúdo horizontal e verticalmente.
    alignItems: 'center',
    justifyContent: 'center',
  },
  helloText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

// Exporta o componente App como padrão, para ser usado no ponto de entrada
// do aplicativo (geralmente registrado em index.js via AppRegistry).
export default App;
