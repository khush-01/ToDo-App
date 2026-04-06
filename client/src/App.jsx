import { useState } from 'react'
import './App.css'
import ToDoList from './components/ToDoList'
import AddToDo from './components/AddToDo';

function App() {
  var todoList = [
    {
      id: 1,
      title: 'Learn React',
      completed: false
    },
    {
      id: 2,
      title: 'Build a Todo App',
      completed: false
    },
    {
      id: 3,
      title: 'Master JavaScript',
      completed: true
    }
  ]

  var [todos, setTodos] = useState(todoList);

  return (
    <>
      <h1>To-Do List</h1>
      <AddToDo todos={todos} setTodos={setTodos} />
      <ToDoList todos={todos} />
    </>
  )
}

export default App
