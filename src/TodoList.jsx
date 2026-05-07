import { TodoItem } from "./TodoItem";
import { useTodos } from "./TodoContext";

export function TodoList({ todos } = {}) {
    const context = useTodos();

    const selectedTodos = todos ?? context.todos;

    return (
        <ul className="list">
            {selectedTodos.length === 0 && "No todos yet"}
            {selectedTodos.map(todo =>
                <TodoItem {...todo} key={todo.id} />
            )}
        </ul>
    )
}