/**
 * Exemplo: Navegação entre telas com @react-navigation/native
 *
 * Objetivo da aula:
 * - Mostrar como organizar um app com VÁRIAS telas (algo que toda
 *   aplicação real precisa), em vez de um único componente gigante.
 * - Ensinar o fluxo Login -> Home, navegando e passando dados (params)
 *   de uma tela para outra.
 *
 * Para este exemplo funcionar é preciso instalar as dependências:
 *   npm install @react-navigation/native @react-navigation/native-stack
 *   npm install react-native-screens react-native-safe-area-context
 *
 * @format
 */

import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

// Define quais telas existem e quais "parâmetros" cada uma recebe.
// HomeScreen recebe um parâmetro "nome" vindo da tela de Login.
type RootStackParamList = {
  Login: undefined;
  Home: { nome: string };
};

// Tipo das props que cada tela recebe do navigator (navigation + route).
type LoginProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
type HomeProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <SafeAreaProvider>
      {/* NavigationContainer precisa envolver toda a navegação do app */}
      <NavigationContainer>
        {/* Stack.Navigator empilha as telas: ao navegar, a nova tela
            entra por cima e o usuário pode "voltar" para a anterior */}
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ title: 'Entrar' }}
          />
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Início' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

// Primeira tela: pede um nome e navega para "Home" levando esse nome.
function LoginScreen({ navigation }: LoginProps) {
  const [nome, setNome] = useState('');

  function entrar() {
    if (nome.trim() === '') {
      return;
    }

    // navigation.navigate troca de tela e envia "params" para ela —
    // é assim que uma tela manda dados para a próxima.
    navigation.navigate('Home', { nome: nome.trim() });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity style={styles.button} onPress={entrar}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

// Segunda tela: recebe o nome enviado pela tela de Login (via route.params)
// e mostra um botão para voltar.
function HomeScreen({ route, navigation }: HomeProps) {
  const { nome } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo(a), {nome}!</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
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
});

export default App;
