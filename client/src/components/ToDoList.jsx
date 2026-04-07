import ToDoItem from "./ToDoItem";
import '../css/ToDoList.css'

function ToDoList({ todos, markComplete }) {
    return (
        <div className="todo-list">
            {todos.map((todo) => (
                <ToDoItem id={todo.id} todo={todo} markComplete={markComplete} />
            ))}
        </div>
    )
}

export default ToDoList;