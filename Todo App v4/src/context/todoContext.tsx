import { useState, createContext } from "react";
import type { TodoContextType, ITodo } from "../types/todo";
// type tells compiler that it's metadata only which will be stripped waway during build

// createContext creates the container for the data
// TodoContextType | null because it will match either
// (null) as initial value since app has no data before start
export const TodoContext = createContext<TodoContextType | null>(null);

// TodoProvider wrapper component
// ({ children }) destructuring takes the children prop out of the arguments object to use it in the function
// <{children: React.ReactNode}> accept a prop called children which's type is defined as any valid React UI (text, other components, etc.)
export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, setTodos] = useState<ITodo[]>([
    {
      id: 1,
      title: "context api",
      description: "learn how to use context api by building to do app",
      status: false,
    },
    {
      id: 2,
      title: "emotion",
      description: "use it to style the to do app",
      status: false,
    },
  ]);

  const saveTodo = (title: string, description: string) => {
    const newTodo: ITodo = {
      id: Math.random(),
      title: title,
      description: description,
      status: false,
    };
    setTodos([...todos, newTodo]);
  };

  const updateTodo = (id: number) => {
    todos.filter((todo: ITodo) => {
      if (todo.id === id) {
        todo.status = true;
        setTodos([...todos]);
      }
    });
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        saveTodo,
        updateTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export default TodoProvider;

// By using children in the definition, we are telling React: "I want to create a 'Box' (the Provider) that can hold any other components inside of it, and whatever I put inside that box will have access to my Todo data."
// <TodoProvider>
//   {/* Everything inside here is "children" */}
//   <AddTodo />
//   <Todos />
// </TodoProvider>
