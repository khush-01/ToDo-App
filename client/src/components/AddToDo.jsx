import { useState } from 'react';
import '../css/AddToDo.css'

function AddToDo({ todos, setTodos }) {
    const [inputValue, setInputValue] = useState('');

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleAddTask = () => {
        if (inputValue.trim() !== '') {
            const newTask = {
                id: todos.length + 1,
                title: inputValue,
                completed: false
            };
            setTodos([...todos, newTask]);

            setInputValue('');
        }
    };

    return (
        <div className="add-todo">
            <input
                type="text"
                placeholder="Add a new task..."
                value={inputValue}
                onChange={handleInputChange}
            />
            <button onClick={handleAddTask}>Add</button>
        </div>
    )
}

export default AddToDo;