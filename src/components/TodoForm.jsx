import { useState } from "react";

function TodoForm({ addTodo }) {
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content) return;
    addTodo(content);
    setContent("");
  };

  return (
    <form class="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={content}
        placeholder="請輸入"
        onChange={(e) => setContent(e.target.value)}
      />
      <button type="submit">加入</button>
    </form>
  );
}

export default TodoForm;
