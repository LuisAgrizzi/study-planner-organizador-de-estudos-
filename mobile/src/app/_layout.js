// Stack organiza as rotas do aplicativo com Expo Router.
import { Stack } from 'expo-router';

// Contexto que compartilha as tarefas entre as telas.
import { TaskProvider } from '../context/TaskContext';

// Contexto que compartilha as matérias entre as telas.
import { SubjectProvider } from '../context/SubjectContext';

// Layout principal que envolve as rotas do aplicativo.
export default function Layout() {
  return (
    // Disponibiliza matérias e tarefas para todas as telas do Stack.
    <SubjectProvider>
      <TaskProvider>
        {/* Esconde o cabeçalho padrão das rotas. */}
        <Stack screenOptions={{ headerShown: false }} />
      </TaskProvider>
    </SubjectProvider>
  );
}
