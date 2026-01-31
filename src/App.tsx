import { useTodos } from './hooks/useTodos'
import { AddTodo } from './components/AddTodo'
import { TodoList } from './components/TodoList'
import './App.css'

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()

  return (
    <div className="app">
      <h1>cute todos</h1>
      <AddTodo onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}

export default App
