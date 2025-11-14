import React from 'react'
import { Link } from 'react-router-dom'   

function MainLayout() {
  return (
    <div>
      <nav
        style={{
          display: 'flex',
          gap: '20px',
          backgroundColor: '#f5f5f5',
          padding: '10px',
        }}
      >
        <Link
          to="/login"
          style={{
            color: '#007bff',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          Login
        </Link>

        <Link
          to="/register"
          style={{
            color: '#28a745',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          Register
        </Link>
      </nav>
    </div>
  )
}

export default MainLayout
