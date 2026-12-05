// Cria as ferramentas do React para compartilhar estado entre telas.
import { createContext, useContext, useState } from 'react';

// Contexto que disponibiliza matérias para os componentes do aplicativo.
const SubjectContext = createContext(null);

// Matérias iniciais correspondentes às tarefas de demonstração.
const initialSubjects = [
  { id: '1', name: 'Matemática', notes: '' },
  { id: '2', name: 'Biologia', notes: '' },
];

// Mantém a lista de matérias acessível às telas dentro deste Provider.
export function SubjectProvider({ children }) {
  // Guarda as matérias e permite atualizá-las durante o uso do aplicativo.
  const [subjectList, setSubjectList] = useState(initialSubjects);

  return (
    <SubjectContext.Provider value={{ subjectList, setSubjectList }}>
      {children}
    </SubjectContext.Provider>
  );
}

// Hook usado pelas telas para acessar as matérias compartilhadas.
export function useSubjects() {
  const context = useContext(SubjectContext);

  // Ajuda a encontrar o erro se o hook for usado fora do Provider.
  if (!context) {
    throw new Error('useSubjects deve ser usado dentro de SubjectProvider');
  }

  return context;
}
