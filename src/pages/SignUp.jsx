import React from 'react'
import { Link } from 'react-router-dom'

const SignUp = () => {
  return (
    <div>
        <h1 >signup going to login</h1>
        <Link to={'/login'} >go to login</Link>
    </div>
  )
}

export default SignUp