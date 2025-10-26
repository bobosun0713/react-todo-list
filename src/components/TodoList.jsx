import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import TodoFormEdit from "./TodoFormEdit";

function TodoList({
  todos,
  deleteTodo,
  editTodo,
  toggleCompleted,
  toggleEditing,
}) {
  return (
    <div className="todo-list">
      {todos.map((todo) =>
        todo.isEditing ? (
          <TodoFormEdit todo={todo} editTodo={editTodo}></TodoFormEdit>
        ) : (
          <div
            className={`todo-item ${
              todo.isCompleted ? "todo-item--completed" : ""
            }`}
            key={todo.id}
          >
            <p onClick={() => toggleCompleted(todo.id)}>{todo.content}</p>
            <div
              className={`todo-action ${
                todo.isCompleted ? "todo-action--completed" : ""
              }`}
            >
              <CiEdit
                onClick={() => !todo.isCompleted && toggleEditing(todo.id)}
              ></CiEdit>
              <MdDelete
                onClick={() => !todo.isCompleted && deleteTodo(todo.id)}
              ></MdDelete>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default TodoList;
