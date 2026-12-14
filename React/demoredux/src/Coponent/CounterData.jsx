import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../features/Counter/counterSlice'

function CounterData() {

    const {count} = useSelector((state)=> state.count)

    // const test = useSelector((state)=> state.count.count)

    console.log(count)

    const dispatch = useDispatch()

    
  return (
    <div>
        <h1>Hello counter app</h1>
        <h1>Count : {count}</h1>
        <button onClick={()=>dispatch(increment())}>Increment</button>
        <button onClick={()=>dispatch(decrement())}>Decrement</button>
        <button onClick={()=>dispatch(reset())}>Increment</button>
    </div>
  )
}

export default CounterData