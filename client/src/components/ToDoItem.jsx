import '../css/ToDoItem.css'

function ToDoItem({ id, todo, markComplete }) {
    return (
        <div className={`todo-item ${todo.completed ? 'strikethrough' : ''}`} onClick={() => markComplete(todo.id)}>
            <label htmlFor={`todo-${id}`}>{todo.title}</label>
        </div>
    )
}

export default ToDoItem;