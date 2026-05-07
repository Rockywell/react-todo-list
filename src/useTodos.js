import { useEffect, useState } from "react";

export function useTodosLogic() {
    const [todos, setTodos] = useState(() => {
        const localValue = localStorage.getItem("ITEM");
        if (localValue == null) return [];
        return JSON.parse(localValue);
    });

    useEffect(() => {
        localStorage.setItem("ITEM", JSON.stringify(todos));
    }, [todos]);


    function add(title) {
        setTodos(current => [
            ...current,
            {
                id: crypto.randomUUID(),
                title,
                completed: false
            }
        ]);
    }

    function toggle(id, completed) {
        setTodos(current =>
            current.map(todo =>
                todo.id === id
                    ? { ...todo, completed }
                    : todo
            )
        );
    }

    function remove(id) {
        setTodos(current =>
            current.filter(todo => todo.id !== id)
        );
    }

    return { todos, add, toggle, remove };
}