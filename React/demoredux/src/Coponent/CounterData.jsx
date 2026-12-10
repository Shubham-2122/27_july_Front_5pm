import React from 'react'
import { useSelector } from 'react-redux'

function CounterData() {

    const {count} = useSelector((state)=> state.count)

    // const test = useSelector((state)=> state.count.count)

    console.log(count)

    
  return (
    <div>
        <h1>Hello counter app</h1>
    </div>
  )
}

export default CounterData