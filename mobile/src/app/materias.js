// Link cria uma navegação para outra rota do aplicativo.
import { Link } from 'expo-router';

// Guarda o estado local do formulário de cadastro.
import { useState } from 'react';

// Componentes visuais e de interação do React Native.
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

// Hook que dá acesso à lista de tarefas compartilhada.
import { useTasks } from '../context/TaskContext';

// Hook que acessa as matérias compartilhadas.
import { useSubjects } from '../context/SubjectContext';

// Componente que representa a tela de matérias.
export default function MateriasScreen() {
    // Lê as tarefas que o TaskProvider compartilha com as telas.
    const { taskList } = useTasks();

    // Lê as matérias que o SubjectProvider compartilha com as telas.
    const { subjectList, setSubjectList } = useSubjects();

    // Guarda o texto digitado e uma mensagem de validação.
    const [newSubjectName, setNewSubjectName] = useState('');
    const [subjectError, setSubjectError] = useState('');

    // Valida o nome e adiciona a matéria ao contexto compartilhado.
    const handleAddSubject = () => {
        const name = newSubjectName.trim();

        if (!name) {
            setSubjectError('Digite o nome da matéria.');
            return;
        }

        const alreadyExists = subjectList.some(
            (subject) => subject.name.toLowerCase() === name.toLowerCase()
        );

        if (alreadyExists) {
            setSubjectError('Essa matéria já está cadastrada.');
            return;
        }

        setSubjectList((currentSubjects) => [
            ...currentSubjects,
            { id: String(Date.now()), name, notes: '' },
        ]);

        setNewSubjectName('');
        setSubjectError('');
    };

    // ScrollView permite rolar a tela se o conteúdo for maior que o celular.
    // contentContainerStyle aplica os estilos ao conteúdo rolável.
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.content}>
                {/* Identificação pequena que aparece acima do título. */}
                <Text style={styles.eyebrow}>ORGANIZADO DE ESTUDOS</Text>

                {/* Título principal da tela. */}
                <Text style={styles.title}>Minhas matérias</Text>

                {/* Explica de onde vêm as matérias exibidas. */}
                <Text style={styles.subtitle}>
                    Matérias cadastradas no seu planejamento.
                </Text>

                {/* Formulário para cadastrar uma nova matéria. */}
                <View style={styles.form}>
                    <TextInput
                        style={styles.input}
                        value={newSubjectName}
                        onChangeText={setNewSubjectName}
                        placeholder="Nome da matéria"
                        accessibilityLabel="Nome da matéria"
                    />

                    {subjectError ? (
                        <Text style={styles.errorText}>{subjectError}</Text>
                    ) : null}

                    <Pressable style={styles.addButton} onPress={handleAddSubject}>
                        <Text style={styles.addButtonText}>Adicionar matéria</Text>
                    </Pressable>
                </View>

                {/* Se não houver matérias, mostra uma mensagem vazia. */}
                {subjectList.length === 0 ? (
                    <View style={styles.card}>
                        <Text style={styles.subjectName}>
                            Nenhuma matéria cadastrada
                        </Text>
                        <Text style={styles.subjectInfo}>
                            As matérias cadastradas aparecerão aqui.
                        </Text>
                    </View>
                ) : (
                    // Se houver matérias, cria um cartão para cada matéria cadastrada.
                    subjectList.map((subject) => {
                        // Conta tarefas desta matéria que ainda não foram concluídas.
                        const pendingCount = taskList.filter(
                            (task) => task.subject === subject.name && !task.completed
                        ).length;

                        // Retorna o cartão da matéria atual.
                        return (
                            <View key={subject.id} style={styles.card}>
                                {/* Mostra o nome da matéria. */}
                                <Text style={styles.subjectName}>{subject.name}</Text>

                                {/* Mostra quantas tarefas pendentes ela possui. */}
                                <Text style={styles.subjectInfo}>
                                    Pendentes: {pendingCount}
                                </Text>
                            </View>
                        );
                    })
                )}

                {/* Link leva de volta à rota principal: /. */}
                <Link href="/" asChild>
                    {/* Pressable permite tocar no botão de voltar. */}
                    <Pressable style={styles.backButton}>
                        <Text style={styles.backButtonText}>Voltar ao Dashboard</Text>
                    </Pressable>
                </Link>
            </View>
        </ScrollView>
    );
}

// Estilos visuais usados pelos componentes desta tela.
const styles = StyleSheet.create({
    // Define fundo, espaçamento e alinhamento do conteúdo rolável.
    container: {
        flexGrow: 1,
        backgroundColor: '#F5F7F4',
        padding: 18,
        paddingTop: 32,
        alignItems: 'center',
    },

    // Limita a largura do conteúdo em telas grandes.
    content: {
        width: '100%',
        maxWidth: 800,
    },

    // Estilo do texto pequeno acima do título.
    eyebrow: {
        color: '#466C52',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 1.2,
    },

    // Estilo do título principal.
    title: {
        color: '#20221F',
        fontSize: 28,
        fontWeight: '700',
        marginTop: 8,
    },

    // Estilo da descrição abaixo do título.
    subtitle: {
        color: '#777A72',
        fontSize: 14,
        marginTop: 6,
        marginBottom: 20,
    },

    // Agrupa o campo, o aviso de validação e o botão de cadastro.
    form: {
        marginBottom: 20,
    },

    // Aparência do campo onde o usuário digita o nome da matéria.
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DCE4DC',
        borderRadius: 12,
        padding: 14,
        marginBottom: 8,
    },

    // Destaca mensagens de validação.
    errorText: {
        color: '#B42318',
        fontSize: 13,
        marginBottom: 8,
    },

    // Aparência e área de toque do botão de cadastro.
    addButton: {
        backgroundColor: '#466C52',
        borderRadius: 12,
        padding: 14,
        alignItems: 'center',
    },

    // Estilo do texto dentro do botão de cadastro.
    addButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },

    // Aparência do cartão de cada matéria.
    card: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DCE4DC',
        borderLeftWidth: 4,
        borderLeftColor: '#466C52',
        borderRadius: 16,
        padding: 16,
        marginBottom: 10,
    },

    // Estilo do nome da matéria no cartão.
    subjectName: {
        color: '#20221F',
        fontSize: 18,
        fontWeight: '700',
    },

    // Estilo do texto com a contagem de tarefas pendentes.
    subjectInfo: {
        color: '#777A72',
        fontSize: 14,
        marginTop: 6,
    },

    // Aparência e área de toque do botão de voltar.
    backButton: {
        backgroundColor: '#466C52',
        borderRadius: 12,
        padding: 14,
        alignItems: 'center',
        marginTop: 10,
    },

    // Estilo do texto dentro do botão.
    backButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
