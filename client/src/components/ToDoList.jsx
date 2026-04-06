import ToDoItem from "./ToDoItem";
import '../css/ToDoList.css'

function ToDoList({ todos }) {
    return (
        <div className="todo-list">
            <ul>
                {todos.map(todo => <ToDoItem key={todo.id} todo={todo} />)}
            </ul>
        </div>
    )
}

export default ToDoList;