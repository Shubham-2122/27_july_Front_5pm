import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deletetodo } from '../features/Counter/todoSlice'

function Todolist() {

    const {todos} = useSelector((state)=>state.todo)
    console.log(todos)

    const dispatch = useDispatch()

  return (
    <div>
        <h1>Hello this todo list </h1>
        <ul>
            {
                todos  && todos.map((data,index)=>{
                    return(
                        <li>{data} <button>Edit</button> <button onClick={()=>dispatch(deletetodo(index))}>Delete</button></li>
                    )
                })
            }
        </ul>
    </div>
  )
}

export default Todolist