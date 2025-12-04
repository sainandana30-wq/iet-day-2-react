import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    var [name,setName]=useState()
    const react= () => {
        setName("react")

    }
    const angular = () => {
        setName("angular")
    }
    const python = () => {
        setName("python")
    }
  return (
    <div>
          <h2>welcome {name}</h2>
          <Button variant='filled' onClick={react}> React</Button> &nbsp; &nbsp;
          <Button variant='filled ' onClick={angular}> angular</Button> &nbsp; &nbsp;
          <Button variant='filled ' onClick={python}>python</Button>

    </div>
  )
}

export default Name
