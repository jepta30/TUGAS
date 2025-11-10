import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Login from './Pages/Login'

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      
      {/* Navbar sederhana */}
      <nav style={{
        backgroundColor: '#007bff',
        color: 'white',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      }}>
        <div>
          <Link to="/" style={navLink}>Home</Link>
          <Link to="/about" style={navLink}>About</Link>
          <Link to="/contact" style={navLink}>Contact</Link>
          <Link to="/login" style={navLink}>Login</Link>
        </div>
      </nav>

      {/* Konten halaman */}
      <div style={{
        backgroundColor: 'white',
        maxWidth: '800px',
        margin: '30px auto',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '10px',
        backgroundColor: '#007bff',
        color: 'white',
        marginTop: 'auto'
      }}>
        © 2025 Jepta Sembiring
      </footer>
    </div>
  )
}

// Style untuk link navigasi
const navLink = {
  color: 'white',
  textDecoration: 'none',
  marginRight: '15px',
  fontWeight: 'bold',
}

export default App
