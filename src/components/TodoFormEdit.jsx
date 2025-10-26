import { useState } from "react";

function TodoForm({ todo, editTodo }) {
  const [content, setContent] = useState(todo.content);

  const handleSubmit = (e) => {
    e.preventDefault();
    editTodo(todo.id, content);
  };

  return (
    <form class="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={content}
        placeholder="請輸入"
        onChange={(e) => setContent(e.target.value)}
      />
      <button type="submit">完成</button>
    </form>
  );
}

export default TodoForm;
