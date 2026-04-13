import React, { useState, useContext } from "react";
import { TodoContext } from "../context/todoContext";

const AddTodo = () => {
  const context = useContext(TodoContext);
  if (!context) return null; // prevents crash if context is not ready

  const { saveTodo } = context;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSaveTodo = (e: React.SubmitEvent) => {
    // will SubmitEvent work instead of FormEvent?
    e.preventDefault(); // prevent reload

    saveTodo(title, description);

    // reset state
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSaveTodo}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTitle(e.target.value)
        }
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setDescription(e.target.value)
        }
      />
      <button type="submit" disabled={!title}>
        Add Todo
      </button>
    </form>
  );
};

export default AddTodo;
