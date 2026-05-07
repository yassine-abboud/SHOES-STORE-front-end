import React from 'react'
import { Link } from 'react-router-dom'
import './Error.css'
const Error = () => {
  return (

    <div className="error-container">
      <h1>404</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
      <button><Link to="/" className="error-button">Go Back Home</Link></button>
    </div>
  )
}

export default Error
