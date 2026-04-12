import { useState } from 'react';
import '../css/AddToDo.css'

function AddToDo({ todos, setTodos }) {
    const [inputValue, setInputValue] = useState('');

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleAddTask = (e) => {
        e.preventDefault();

        if (inputValue.trim() !== '') {
            const newTask = {
                id: todos.length + 1,
                title: inputValue,
                completed: false
            };
            setTodos([...todos, newTask]);

            fetch('http://localhost:3000/api/tasks/createnew', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newTask)
            })
                .then(res => res.json())
                .then(data => console.log('Task added:', data))
                .catch(err => console.error('Error adding task:', err));

        }
        setInputValue('');
    };

    return (
        <form className="add-todo">
            <input
                type="text"
                placeholder="Add a new task..."
                value={inputValue}
                onChange={handleInputChange}
            />
            <button onClick={handleAddTask}>Add</button>
        </form>
    )
}

export default AddToDo;