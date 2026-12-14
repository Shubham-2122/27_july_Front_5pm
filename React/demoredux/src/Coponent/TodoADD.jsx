import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addtodo } from '../features/Counter/todoSlice'

function TodoADD() {

    const [name,setname] = useState("")

    const dispatch = useDispatch()

    const getsubmit=(e)=>{
        e.preventDefault()
        dispatch(addtodo(name))
        setname("")
    }

  return (
    <div>
        <h1>Add your Name in List</h1>
        <form action="" onSubmit={getsubmit}>
            <input type="text" value={name} onChange={(e)=>setname(e.target.value)} placeholder='Enter your name' />
            <input type="submit" value="add" />
        </form>
    </div>
  )
}

export default TodoADD