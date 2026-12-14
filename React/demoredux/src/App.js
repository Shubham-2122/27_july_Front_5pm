import React from 'react'
import Todolist from './Coponent/Todolist'
import TodoADD from './Coponent/TodoADD'
// import CounterData from './Coponent/CounterData'

function App() {
  return (
    <div>
      {/* <h1>Hello Redux app</h1> */}
      {/* <CounterData /> */}
      <TodoADD />
      <Todolist />
    </div>
  )
}

export default App