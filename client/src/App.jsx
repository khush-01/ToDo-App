import { useEffect, useState } from 'react'
import './App.css'
import ToDoList from './components/ToDoList'
import AddToDo from './components/AddToDo';

function App() {
  var [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/tasks/fetchall')
      .then(res => res.json())
      .then(data => setTodos(data))
  }, []);

  const markComplete = (id) => {
    setTodos(todos.map(todo => {
      if (todo.id === id) {
        todo.completed = !todo.completed

        fetch(`http://localhost:3000/api/tasks/updatetask/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          }
        })
      }
      return todo;
    }))
  }

  const deleteTask = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))

    fetch(`http://localhost:3000/api/tasks/deletetask/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }

  return (
    <>
      <h1>To-Do List</h1>
      <AddToDo todos={todos} setTodos={setTodos} />
      <ToDoList todos={todos} markComplete={markComplete} deleteTask={deleteTask} />
    </>
  )
}

export default App
