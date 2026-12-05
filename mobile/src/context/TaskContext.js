import { createContext, useContext, useState } from 'react';

const TaskContext = createContext(null);

const initialTasks = [
  {
    id: '1',
    name: 'Lista de exercícios - funções',
    subject: 'Matemática',
    date: 'Hoje',
    completed: false,
  },
  {
    id: '2',
    name: 'Revisar capítulo 3',
    subject: 'Biologia',
    date: 'Amanhã',
    completed: false,
  },
];

export function TaskProvider({ children }) {
  const [taskList, setTaskList] = useState(initialTasks);

  return (
    <TaskContext.Provider value={{ taskList, setTaskList }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error('useTasks deve ser usado dentro de TaskProvider');
  }

  return context;
}
