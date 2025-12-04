import { AppBar, Button, Toolbar } from '@mui/material'
import { Link } from 'react-router-dom'
import React from 'react'

const NavBar = () => {
  return (
      <div>
          <AppBar >
           <Toolbar>
          <h4>Myapp</h4> &nbsp; &nbsp;
          <Link to="/Login">
            <Button variant='contained'>Login</Button>
          </Link> &nbsp; &nbsp;
          <Link to="/">
              <Button variant='contained'>Signup</Button> 
          </Link>
          <Link to="/state">
            <Button variant='contained'>State</Button></Link>
            <Link to="/count">
            <Button variant='contained'>Count</Button>  
            </Link>
            <Link to="/name">
              <Button variant='contained'>Name</Button>  
          </Link>
          <Link to="/api">
            <Button variant='contained'>Api</Button>
          </Link>
          <Link to="/product">
            <Button variant='contained'>Product</Button>
            </Link>
            </Toolbar>
      </AppBar>
      <br /><br /><br /><br />
    </div>
  )
}

export default NavBar