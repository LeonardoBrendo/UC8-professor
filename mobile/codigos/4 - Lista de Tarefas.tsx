/**
 * Exemplo: Lista de Tarefas (To-Do List)
 *
 * Objetivo da aula:
 * - Sair de "um único estado" (como na calculadora) e trabalhar com
 *   uma COLEÇÃO de dados (array de objetos) guardada em useState.
 * - Renderizar listas dinâmicas com FlatList.
 * - Adicionar e remover itens atualizando o estado de forma imutável
 *   (sem alterar o array original, sempre criando um novo).
 *
 * @format
 */

import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Formato de cada tarefa guardada na lista.
type Tarefa = {
  id: string;
  texto: string;
};

function App() {
  return (
    <SafeAreaProvider>
      <ListaDeTarefas />
    </SafeAreaProvider>
  );
}

function ListaDeTarefas() {
  // Texto que está sendo digitado no campo de entrada.
  const [novaTarefa, setNovaTarefa] = useState('');

  // Lista de tarefas já adicionadas (array de objetos).
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  // Adiciona a tarefa digitada ao final da lista.
  function adicionarTarefa() {
    // Ignora textos vazios (ou só com espaços).
    if (novaTarefa.trim() === '') {
      return;
    }

    const tarefa: Tarefa = {
      id: Date.now().toString(), // id simples baseado no horário atual
      texto: novaTarefa.trim(),
    };

    // Importante: criamos um NOVO array (com spread "...tarefas") em vez
    // de modificar o array antigo — é assim que o React percebe a mudança.
    setTarefas([...tarefas, tarefa]);
    setNovaTarefa('');
  }

  // Remove a tarefa cujo id foi informado, filtrando o array.
  function removerTarefa(id: string) {
    setTarefas(tarefas.filter(item => item.id !== id));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Tarefas</Text>

      {/* Campo + botão para adicionar uma nova tarefa */}
      <View style={styles.formRow}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma tarefa..."
          value={novaTarefa}
          onChangeText={setNovaTarefa}
        />
        <TouchableOpacity style={styles.addButton} onPress={adicionarTarefa}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* FlatList renderiza a lista de forma otimizada (só desenha os
          itens visíveis na tela, mesmo que a lista seja muito grande) */}
      <FlatList
        style={styles.list}
        data={tarefas}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma tarefa adicionada ainda.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.taskRow}>
            <Text style={styles.taskText}>{item.texto}</Text>
            <TouchableOpacity onPress={() => removerTarefa(item.id)}>
              <Text style={styles.removeText}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
      />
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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  formRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginRight: 8,
  },
  addButton: {
    width: 48,
    backgroundColor: '#1e88e5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 24,
  },
  taskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  taskText: {
    fontSize: 16,
    flex: 1,
    marginRight: 12,
  },
  removeText: {
    color: '#e53935',
    fontWeight: 'bold',
  },
});

export default App;
