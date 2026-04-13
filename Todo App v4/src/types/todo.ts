// use interface for real world object
export interface ITodo {
    id: number;
    title: string;
    description: string;
    status: boolean;
}

// use type for react logic structures
export type TodoContextType = {
    todos: ITodo[];
    saveTodo: (title: string, description: string) => void;
    updateTodo: (id: number) => void;
}
