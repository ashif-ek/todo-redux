

import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { addTodo, deleteTodo } from "./todoSlice.js"
import "./App.css"

function App() {
  const [input, setInput] = useState("")
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  

  return (
    <>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="add any todo"
      />
      <button onClick={() => dispatch(addTodo(input))}>Add</button>
    

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
        <button onClick={() => dispatch(deleteTodo(index))}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
