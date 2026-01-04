export default function Formlist({ todos, completeTodo }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
            <input
            type="checkbox"
            onChange={() => completeTodo(todo.id)}
            />
            <span>{todo.text}</span>
        </li>
      ))}
    </ul>
  );
}
