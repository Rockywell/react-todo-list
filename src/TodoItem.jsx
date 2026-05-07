import { useTodos } from "./TodoContext";

export function TodoItem({ id, title, completed }) {
    const { toggle, remove } = useTodos();

    return (
        <li className="list-item">
            <label>
                <input
                    type="checkbox"
                    checked={completed}
                    onChange={e => toggle(id, e.target.checked)}
                />
                {title}
            </label>

            <button
                className="btn btn-danger"
                onClick={() => remove(id)}
            >
                Delete
            </button>
        </li>
    );
}