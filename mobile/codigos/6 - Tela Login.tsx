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

// Componente que desenha o conteúdo da tela (tela de login).
function AppContent() {
  // Estados que guardam o que o usuário digita nos campos.
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  // Estado que guarda a mensagem exibida após a tentativa de login
  // ('' = nenhuma mensagem, 'sucesso' ou 'erro').
  const [resultado, setResultado] = useState<'sucesso' | 'erro' | ''>('');

  // Chamado ao tocar no botão "Entrar".
  // Compara os valores digitados com as credenciais esperadas.
  function handleLogin() {
    if (email === 'teste@gmail.com' && senha === '12345') {
      setResultado('sucesso');
    } else {
      setResultado('erro');
    }
  }

  return (
    // View ocupando toda a tela (flex: 1, definido em "styles" abaixo)
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      {/* Credenciais de teste exibidas para o aluno */}
      <Text style={styles.hintText}>
        Use: teste@gmail.com / 12345
      </Text>

      {/* Mensagem exibida após a tentativa de login */}
      {resultado === 'sucesso' && (
        <Text style={styles.successText}>Login realizado com sucesso!</Text>
      )}
      {resultado === 'erro' && (
        <Text style={styles.errorText}>E-mail ou senha incorretos.</Text>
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
  button: {
    width: '100%',
    backgroundColor: '#1e88e5',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hintText: {
    marginTop: 16,
    fontSize: 14,
    color: '#888',
  },
  successText: {
    marginTop: 16,
    fontSize: 16,
    color: 'green',
    fontWeight: 'bold',
  },
  errorText: {
    marginTop: 16,
    fontSize: 16,
    color: 'red',
    fontWeight: 'bold',
  },
});

// Exporta o componente App como padrão, para ser usado no ponto de entrada
// do aplicativo (geralmente registrado em index.js via AppRegistry).
export default App;
