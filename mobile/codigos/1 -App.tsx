/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

// NewAppScreen é a "tela de boas-vindas" padrão que o React Native CLI
// gera em projetos novos (links para documentação, tutorial etc).
import { NewAppScreen } from '@react-native/new-app-screen';

// Componentes e hooks vindos do núcleo do React Native:
// - StatusBar: controla a barra de status do celular (cor do texto/ícones)
// - StyleSheet: cria objetos de estilo otimizados (parecido com CSS)
// - useColorScheme: hook que informa se o sistema está em modo claro ou escuro
// - View: o componente de "container" mais básico (equivalente a uma <div>)
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';

// SafeAreaProvider/useSafeAreaInsets: lidam com as "áreas seguras" da tela,
// ou seja, espaços que não devem ter conteúdo por causa de notch, câmera
// frontal, barra de status, gestos do sistema etc.
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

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
      {/* Ajusta a cor do texto/ícones da barra de status conforme o tema:
          - 'light-content' -> ícones claros (para fundos escuros)
          - 'dark-content'  -> ícones escuros (para fundos claros) */}
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      {/* Componente filho que realmente desenha o conteúdo da tela */}
      <AppContent />
    </SafeAreaProvider>
  );
}

// Componente separado apenas para poder usar o hook useSafeAreaInsets,
// que só funciona dentro de um <SafeAreaProvider> (por isso não é chamado
// diretamente dentro de App).
function AppContent() {
  // Retorna um objeto com as distâncias seguras em cada borda da tela:
  // { top, bottom, left, right }
  const safeAreaInsets = useSafeAreaInsets();

  return (
    // View ocupando toda a tela (flex: 1, definido em "styles" abaixo)
    <View style={styles.container}>
      {/* Renderiza a tela de boas-vindas padrão do React Native,
          repassando as informações de área segura para que ela
          ajuste seu próprio layout corretamente. */}
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

// StyleSheet.create gera estilos otimizados (parecido com CSS-in-JS).
const styles = StyleSheet.create({
  container: {
    // flex: 1 faz o componente ocupar todo o espaço disponível do pai —
    // neste caso, a tela inteira do dispositivo.
    flex: 1,
  },
});

// Exporta o componente App como padrão, para ser usado no ponto de entrada
// do aplicativo (geralmente registrado em index.js via AppRegistry).
export default App;
