import { useNavigate } from 'react-router'

export default function LogoutButton({ onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    onLogout()
    navigate('/login')
  }

  return (
    <button 
      onClick={handleLogout} 
    >
      Logout
    </button>
  )
}
