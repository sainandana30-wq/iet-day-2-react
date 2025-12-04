import { Button, TextField } from '@mui/material'
import React from 'react'
const Signup = () => {
  return (
    <div>
      <br></br> <h2>SIGN UP</h2>
      <br /><br /><TextField label="Name" variant="outlined" />  
      <br /><br />
      <TextField label="Email" varient="outlined" />
      <br /><br />
      <TextField label="password" varient="outlined" />
      <br /><br />
      <Button varient ='contained'>signup</Button>
    </div>
  )
}

export default Signup
