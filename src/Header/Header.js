import React from 'react'
import { Link } from 'react-router'

const Header = () => {
  return ( 
    <> 
    <Link to={'/'} >Homepage</Link>
    <Link to={'/about'} >About Us</Link>
    </>
  )
}

export default Header