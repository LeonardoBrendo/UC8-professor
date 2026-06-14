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
// - TextInput: campo de entrada de texto
// - TouchableOpacity: área clicável com efeito de opacidade ao tocar
// - useColorScheme: hook que informa se o sistema está em modo claro ou escuro
// - useState: hook que guarda valores que podem mudar (estado do componente)
// - View: o componente de "container" mais básico (equivalente a uma <div>)
import { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';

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

// Componente que desenha o conteúdo da tela (calculadora simples).
function AppContent() {
  // Estados que guardam os números digitados pelo usuário.
  const [numeroA, setNumeroA] = useState('');
  const [numeroB, setNumeroB] = useState('');

  // Estado que guarda o resultado exibido na tela ('' = nenhum resultado ainda).
  const [resultado, setResultado] = useState('');

  // Converte os textos digitados em números e aplica a operação escolhida.
  function calcular(operacao: '+' | '-' | '*' | '/') {
    const a = Number(numeroA);
    const b = Number(numeroB);

    let valor: number;
    switch (operacao) {
      case '+':
        valor = a + b;
        break;
      case '-':
        valor = a - b;
        break;
      case '*':
        valor = a * b;
        break;
      case '/':
        valor = a / b;
        break;
    }

    setResultado(String(valor));
  }

  return (
    // View ocupando toda a tela (flex: 1, definido em "styles" abaixo)
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora</Text>

      <TextInput
        style={styles.input}
        placeholder="Primeiro número"
        keyboardType="numeric"
        value={numeroA}
        onChangeText={setNumeroA}
      />

      <TextInput
        style={styles.input}
        placeholder="Segundo número"
        keyboardType="numeric"
        value={numeroB}
        onChangeText={setNumeroB}
      />

      {/* Linha com os botões de operação */}
      <View style={styles.operationsRow}>
        <TouchableOpacity style={styles.operationButton} onPress={() => calcular('+')}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.operationButton} onPress={() => calcular('-')}>
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.operationButton} onPress={() => calcular('*')}>
          <Text style={styles.buttonText}>×</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.operationButton} onPress={() => calcular('/')}>
          <Text style={styles.buttonText}>÷</Text>
        </TouchableOpacity>
      </View>

      {/* Resultado da operação */}
      {resultado !== '' && (
        <Text style={styles.resultText}>Resultado: {resultado}</Text>
      )}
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
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
    fontSize: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  operationsRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  operationButton: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#1e88e5',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  resultText: {
    marginTop: 24,
    fontSize: 20,
    fontWeight: 'bold',
  },
});

// Exporta o componente App como padrão, para ser usado no ponto de entrada
// do aplicativo (geralmente registrado em index.js via AppRegistry).
export default App;
