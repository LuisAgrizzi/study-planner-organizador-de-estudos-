// Componentes visuais usados nesta tela.
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

// Guarda os dados que mudam durante o uso do aplicativo.
import { useState } from 'react';

// Hook que acessa as tarefas compartilhadas pelo contexto.
import { useTasks } from '../context/TaskContext';

// Componente responsável por exibir e filtrar a lista de tarefas.
export default function TaskManager() {
  // Obtém a lista compartilhada com as outras telas.
  const { taskList, setTaskList } = useTasks();

  // Guarda qual filtro está selecionado.
  const [filter, setFilter] = useState('todas');

  // Guarda a tarefa que está aguardando confirmação para exclusão.
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Cria uma lista de tarefas conforme o filtro escolhido.
  const filteredTasks = taskList.filter((task) => {
    if (filter === 'pendentes') {
      return task.completed === false;
    }

    if (filter === 'concluidas') {
      return task.completed === true;
    }

    // O filtro "todas" mantém todas as tarefas na lista.
    return true;
  });

  // Alterna uma tarefa entre pendente e concluída.
  const toggleTask = (taskId) => {
    setTaskList((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Remove a tarefa selecionada da lista compartilhada.
  const deleteTask = (taskId) => {
    setTaskList((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  };

  // Guarda qual tarefa está sendo editada.
  const [editingTaskId, setEditingTaskId] = useState(null);

  // Guarda temporariamente os valores digitados no formulário.
  const [editForm, setEditForm] = useState({
    name: '',
    subject: '',
    date: '',
  });

  // Guarda a mensagem quando algum campo obrigatório está vazio.
  const [editError, setEditError] = useState('');

  // Copia os dados da tarefa para o formulário de edição.
  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditError('');
    setEditForm({
      name: task.name,
      subject: task.subject,
      date: task.date,
    });
  };

  // Valida os campos e salva a tarefa atualizada no contexto.
  const saveEdit = (taskId) => {
    const name = editForm.name.trim();
    const subject = editForm.subject.trim();
    const date = editForm.date.trim();

    if (!name || !subject || !date) {
      setEditError('Preencha nome, matéria e data antes de salvar.');
      return;
    }

    setTaskList((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, name, subject, date } : task
      )
    );

    // Limpa o aviso e fecha o modo de edição depois de salvar.
    setEditError('');
    setEditingTaskId(null);
  };

  return (
    // Permite rolar a tela quando o conteúdo for maior que o espaço disponível.
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tarefas</Text>

      {/* Botões que atualizam o filtro selecionado. */}
      <View style={styles.filters}>
        {[
          { label: 'Todas', value: 'todas' },
          { label: 'Pendentes', value: 'pendentes' },
          { label: 'Concluídas', value: 'concluidas' },
        ].map((option) => (
          <Pressable
            key={option.value}
            style={[
              styles.filterButton,
              filter === option.value && styles.filterButtonActive,
            ]}
            onPress={() => setFilter(option.value)}
          >
            <Text
              style={[
                styles.filterText,
                filter === option.value && styles.filterTextActive,
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Mostra uma mensagem ou os cartões conforme o resultado do filtro. */}
      {filteredTasks.length === 0 ? (
        <Text style={styles.emptyText}>Nenhuma tarefa encontrada.</Text>
      ) : (
        filteredTasks.map((task) => (
          <View key={task.id} style={styles.card}>
            {editingTaskId === task.id ? (
              // Mostra os campos de edição somente no cartão selecionado.
              <View>
                <TextInput
                  style={styles.input}
                  value={editForm.name}
                  onChangeText={(name) =>
                    setEditForm((currentForm) => ({ ...currentForm, name }))
                  }
                  placeholder="Nome da tarefa"
                  accessibilityLabel="Nome da tarefa"
                />
                <TextInput
                  style={styles.input}
                  value={editForm.subject}
                  onChangeText={(subject) =>
                    setEditForm((currentForm) => ({ ...currentForm, subject }))
                  }
                  placeholder="Matéria"
                  accessibilityLabel="Matéria"
                />
                <TextInput
                  style={styles.input}
                  value={editForm.date}
                  onChangeText={(date) =>
                    setEditForm((currentForm) => ({ ...currentForm, date }))
                  }
                  placeholder="Data"
                  accessibilityLabel="Data da tarefa"
                />
                {editError ? (
                  <Text style={styles.errorText}>{editError}</Text>
                ) : null}
                <Pressable
                  style={styles.completeButton}
                  onPress={() => saveEdit(task.id)}
                >
                  <Text style={styles.completeButtonText}>Salvar</Text>
                </Pressable>
                <Pressable
                  style={styles.cancelButton}
                  onPress={() => {
                    setEditingTaskId(null);
                    setEditError('');
                  }}
                >
                  <Text style={styles.cancelButtonText}>Cancelar edição</Text>
                </Pressable>
              </View>
            ) : (
              <>
                <Text style={styles.taskName}>{task.name}</Text>
                <Text style={styles.taskInfo}>
                  {task.subject} - {task.date}
                </Text>
                {/* Abre o formulário preenchido com os dados atuais. */}
                <Pressable
                  style={styles.completeButton}
                  onPress={() => startEditing(task)}
                >
                  <Text style={styles.completeButtonText}>Editar</Text>
                </Pressable>
                {/* Botão para concluir ou reabrir a tarefa. */}
                <Pressable
                  style={[
                    styles.completeButton,
                    task.completed && styles.completeButtonCompleted,
                  ]}
                  onPress={() => toggleTask(task.id)}
                >
                  <Text style={styles.completeButtonText}>
                    {task.completed ? 'Desmarcar conclusão' : 'Concluir tarefa'}
                  </Text>
                </Pressable>
                {/* Pede confirmação antes de remover a tarefa. */}
                {taskToDelete === task.id ? (
                  <View style={styles.deleteConfirmation}>
                    <Text style={styles.confirmationText}>Excluir esta tarefa?</Text>
                    <View style={styles.confirmationActions}>
                      <Pressable
                        style={styles.cancelButton}
                        onPress={() => setTaskToDelete(null)}
                      >
                        <Text style={styles.cancelButtonText}>Cancelar</Text>
                      </Pressable>
                      <Pressable
                        style={styles.deleteButton}
                        onPress={() => {
                          deleteTask(task.id);
                          setTaskToDelete(null);
                        }}
                      >
                        <Text style={styles.deleteButtonText}>Confirmar</Text>
                      </Pressable>
                    </View>
                  </View>
                ) : (
                  <Pressable
                    style={styles.deleteButton}
                    onPress={() => setTaskToDelete(task.id)}
                  >
                    <Text style={styles.deleteButtonText}>Excluir</Text>
                  </Pressable>
                )}
              </>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}

// Estilos da tela, dos filtros e dos cartões de tarefa.
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F7F4',
    padding: 18,
  },
  title: {
    color: '#20221F',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#E7EEE8',
  },
  filterButtonActive: {
    backgroundColor: '#466C52',
  },
  filterText: {
    color: '#46564A',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE4DC',
    borderLeftWidth: 4,
    borderLeftColor: '#466C52',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  taskName: {
    color: '#20221F',
    fontSize: 16,
    fontWeight: '700',
  },
  taskInfo: {
    color: '#777A72',
    fontSize: 14,
    marginTop: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE4DC',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  errorText: {
    color: '#B42318',
    fontSize: 13,
    marginBottom: 8,
  },
  completeButton: {
    alignSelf: 'flex-start',
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#466C52',
  },
  completeButtonCompleted: {
    backgroundColor: '#777A72',
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  deleteConfirmation: {
    marginTop: 12,
  },
  confirmationText: {
    color: '#20221F',
    marginBottom: 8,
  },
  confirmationActions: {
    flexDirection: 'row',
    gap: 8,
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#E7EEE8',
  },
  cancelButtonText: {
    color: '#46564A',
    fontWeight: '600',
  },
  deleteButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#B42318',
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  emptyText: {
    color: '#777A72',
    fontSize: 14,
  },
});





