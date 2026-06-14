/**
 * Exemplo: Consumo de API com fetch
 *
 * Objetivo da aula:
 * - Apresentar o hook useEffect, usado para rodar código quando o
 *   componente é exibido pela primeira vez (ex: buscar dados de uma API).
 * - Trabalhar com dados assíncronos: estados de "carregando", "erro"
 *   e "sucesso", que toda tela que busca dados de fora precisa tratar.
 * - Reaproveitar o FlatList (visto no exemplo de Lista de Tarefas) para
 *   renderizar os dados vindos da internet.
 *
 * API usada (gratuita, sem necessidade de chave/token):
 * https://official-joke-api.appspot.com/jokes/ten
 *
 * @format
 */

import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Formato de cada piada retornada pela API.
type Piada = {
  id: number;
  setup: string;
  punchline: string;
};

const API_URL = 'https://official-joke-api.appspot.com/jokes/ten';

function App() {
  return (
    <SafeAreaProvider>
      <ListaDePiadas />
    </SafeAreaProvider>
  );
}

function ListaDePiadas() {
  // Lista de piadas vindas da API.
  const [piadas, setPiadas] = useState<Piada[]>([]);

  // Indica se a busca ainda está em andamento (mostra um spinner).
  const [carregando, setCarregando] = useState(true);

  // Guarda uma mensagem de erro, caso a busca falhe ('' = sem erro).
  const [erro, setErro] = useState('');

  // Faz a requisição à API e atualiza os estados conforme o resultado.
  async function buscarPiadas() {
    setCarregando(true);
    setErro('');

    try {
      const resposta = await fetch(API_URL);

      if (!resposta.ok) {
        throw new Error('Não foi possível carregar as piadas.');
      }

      const dados: Piada[] = await resposta.json();
      setPiadas(dados);
    } catch (e) {
      setErro('Ocorreu um erro ao buscar os dados. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  // useEffect com array de dependências [] roda a função apenas UMA VEZ,
  // logo após o componente aparecer na tela — ideal para buscar dados iniciais.
  useEffect(() => {
    buscarPiadas();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Piadas (consumo de API)</Text>

      {/* Estado de carregamento */}
      {carregando && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1e88e5" />
          <Text style={styles.infoText}>Carregando piadas...</Text>
        </View>
      )}

      {/* Estado de erro, com botão para tentar novamente */}
      {!carregando && erro !== '' && (
        <View style={styles.center}>
          <Text style={styles.errorText}>{erro}</Text>
          <TouchableOpacity style={styles.button} onPress={buscarPiadas}>
            <Text style={styles.buttonText}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Estado de sucesso: lista de piadas */}
      {!carregando && erro === '' && (
        <FlatList
          data={piadas}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.setupText}>{item.setup}</Text>
              <Text style={styles.punchlineText}>{item.punchline}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    marginTop: 12,
    color: '#888',
  },
  errorText: {
    color: '#e53935',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#1e88e5',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  setupText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  punchlineText: {
    fontSize: 16,
    color: '#444',
  },
});

export default App;
