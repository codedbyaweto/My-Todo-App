import { useState } from 'react'
import Form from "../Components/form"
import Formlist from "../Components/formlist"

export default function App() {
  const [todos, setTodos] = useState([])

  function addTodo(text) {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    }

    setTodos(prevTodo => [...prevTodo, newTodo])
  }

  function completeTodo(id) {
    setTodos(prevTodos => (
      prevTodos.filter(todo => {
        if(todo.id === id) {
          return false
        }
        return true
      })
    ))
  }

  return (
    <main>
      <h1>My ToDo App</h1>
      <Form addTodo={addTodo} />
      <Formlist todos={todos} completeTodo={completeTodo} />
    </main>
  )
}