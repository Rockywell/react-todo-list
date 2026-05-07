import "./styles.css"
import { useTodos } from "./TodoContext";
import { NewTodoForm } from "./NewTodoForm";
import { TodoList } from "./TodoList";

export default function App() {
  const { add } = useTodos();

  return (<>
    <NewTodoForm onSubmit={add} />
    <h1 className="header">Todo List</h1>
    <TodoList />

  </>)
}