import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {
    var [name, setName] = useState()
    var [value, setValue] = useState()
    
    const hadleInput = (e) => {
        console.log(e.target.value);

        setName(e.target.value)
    }    
    const submitHandler = () => {
        setValue(name)
    }
  return (
    <div>
          <h2>welcome {value}</h2>
          <TextField label="Name" variant="outlined" onChange={hadleInput} />
          <Button variant='conatained' onClick={submitHandler} >change name</Button>
    </div>
  )
}

export default StateBasics
