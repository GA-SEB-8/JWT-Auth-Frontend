import {jwtDecode} from 'jwt-decode'

import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import LoginForm from './LoginForm'
import SignUp from './SignupForm'
import Pets from './Pets'
import LogoutButton from './LogoutButton'
import Home from './Home'
import ProtectedRoute from './ProtectedRoute'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  function handleLogin(newToken) {
    setToken(newToken)
  }

  function handleLogout() {
    setToken(null)
    localStorage.removeItem('token')
  }

  // This is how to decode the token and gget the 
  // information that you added to the payload in your login 
  // route in the backend
  if (token) {
    const decodedToken = jwtDecode(token)
    console.log(decodedToken)
  }

  return (
    <Router>
      <div>
        {token ? <LogoutButton onLogout={handleLogout} /> : null}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/pets"
            element={
              <ProtectedRoute>
                <Pets />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  )
}
export default App