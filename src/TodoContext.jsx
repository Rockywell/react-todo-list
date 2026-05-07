import { createContext, useContext } from "react";
import { useTodosLogic } from "./useTodos";

const TodoContext = createContext(null);

export function TodoProvider({ children }) {
    const todos = useTodosLogic();

    return (
        <TodoContext.Provider value={todos}>
            {children}
        </TodoContext.Provider>
    );
}

export function useTodos() {
    return useContext(TodoContext);
}