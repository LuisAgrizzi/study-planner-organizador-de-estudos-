// Link permite voltar à rota principal.
import { Link } from 'expo-router';

// Componentes usados na tela e no botão de voltar.
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Componente que mostra a lista compartilhada de tarefas.
import TaskManager from '../components/TaskManager';

// Tela acessada pela rota /tarefas.
export default function TarefasScreen() {
  return (
    <View style={styles.page}>
      {/* Volta ao Dashboard. */}
      <Link href="/" asChild>
        <Pressable style={styles.backButton}>
          <Text style={styles.backButtonText}>Voltar ao Dashboard</Text>
        </Pressable>
      </Link>

      {/* Renderiza a lista de tarefas. */}
      <TaskManager />
    </View>
  );
}

// Estilos da tela e do botão de voltar.
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F5F7F4',
  },
  backButton: {
    backgroundColor: '#466C52',
    borderRadius: 12,
    padding: 14,
    margin: 18,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});