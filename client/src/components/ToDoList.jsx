import ToDoItem from "./ToDoItem";
import '../css/ToDoList.css'

function ToDoList({ todos, markComplete, deleteTask }) {
    return (
        <div className="todo-list">
            {todos.map((todo) => (
                <ToDoItem
                    id={todo.id}
                    todo={todo}
                    markComplete={markComplete}
                    deleteTask={deleteTask} />
            ))}
        </div>
    )
}

export default ToDoList;