import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

function TodoWrapper() {
  const [todos, setTodos] = useState([]);

  const addTodo = (content) => {
    setTodos([...todos, { content, id: Math.random() }]);
  };

  return (
    <div className="todo-wrapper">
      <h1 class="todo-wrapper__title">代辦事項</h1>
      <TodoForm addTodo={addTodo}></TodoForm>
      <TodoList todos={todos}></TodoList>
    </div>
  );
}

export default TodoWrapper;
