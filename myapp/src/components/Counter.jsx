import React, { useState} from 'react'
import{Button } from '@mui/material'
const Counter = () => {
    var [num , setValue] = useState(0)
    const increment = () => {
        setValue(num+1)
    }
    const decrement = () => {
        setValue(num-1)
    }

    
  return (
    <div>
          <br /><br /><h2>count:{num}</h2>   
          <Button variant='contained' onClick={increment} >+</Button>
          <Button variant='contained' onClick={decrement} >-</Button>
      </div>
  )
}

export default Counter
