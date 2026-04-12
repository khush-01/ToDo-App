import '../css/ToDoItem.css'

function ToDoItem({ id, todo, markComplete, deleteTask }) {
    return (
        <div className={`todo-item ${todo.completed ? 'strikethrough' : ''}`} onClick={() => markComplete(todo.id)}>
            <label htmlFor={`todo-${id}`}>{todo.title}</label>
            <button className='delBtn' onClick={(e) => {
                e.stopPropagation();
                deleteTask(todo.id);
            }}>
                X
            </button>
        </div>
    )
}

export default ToDoItem;