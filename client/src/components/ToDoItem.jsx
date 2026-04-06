import { useState } from "react";
import '../css/ToDoItem.css'

function ToDoItem({ key, todo }) {
    var [isChecked, setIsChecked] = useState(todo.completed);

    return (
        <div className="todo-item">
            <input
                type="checkbox"
                id={`todo-${key}`}
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
            />
            <label htmlFor={`todo-${key}`}>{todo.title}</label>
        </div>
    )
}

export default ToDoItem;