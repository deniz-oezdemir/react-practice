import { useTheme } from "@emotion/react";
import type { ITodo } from "../types/todo";

// defines what data this component need to function
type Props = {
  todo: ITodo;
  updateTodo: (id: number) => void;
};

const Todo: React.FC<Props> = ({ todo, updateTodo }) => {
    // Ruk: is this the best way to work with emotion?
  const theme = useTheme();
  const todoTextStyles = todo.status ? theme.components.todo.completeText : {};
  const completeButtonStyles = todo.status
    ? theme.components.todo.completeButton
    : {};

  return (
    <div className="Todo">
      <div className="Text">
        <h1 css={todoTextStyles}>{todo.title}</h1>
        <span css={todoTextStyles}>{todo.description}</span>
      </div>
      <button
        onClick={() => updateTodo(todo.id)}
        css={completeButtonStyles}
      >
        Complete
      </button>
    </div>
  );
};

export default Todo;

