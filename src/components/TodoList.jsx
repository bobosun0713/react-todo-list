function TodoList({ todos }) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div className="todo-item" key={todo.id}>
          {todo.content}
        </div>
      ))}
    </div>
  );
}

export default TodoList;
