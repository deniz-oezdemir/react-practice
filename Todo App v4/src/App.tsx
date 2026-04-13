import { ThemeProvider } from "@emotion/react";
import TodoProvider from "./context/todoContext";
import ListTodos from "./containers/ListTodos";
import AddTodo from "./components/AddTodo";
import styles from "./styles/theme";

export default function App() {
  return (
    // Ruk: is this the best way to work with emotion?
    <ThemeProvider theme={styles}>
      <TodoProvider>
        <h1>Todo</h1>
        <AddTodo />
        <ListTodos />
      </TodoProvider>
    </ThemeProvider>
  );
}
