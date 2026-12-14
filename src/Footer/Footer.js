import React from 'react'

const Footer = () => {
  return (
    <footer className="site-footer">
      <span>Studio Sunday</span>
      <span>Independent by nature. Better together.</span>
      <span>&copy; {new Date().getFullYear()}</span>
    </footer>
  )
}

export default Footer