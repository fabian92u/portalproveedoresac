import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { defaultRouteByRole } from '../../components/layout/MenuConfig'
import { roles } from '../../data/roles'
import { getStoredUser, setStoredUser } from '../../utils/storage'
import LoginView from './LoginView'

export default function Login() {
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState('proveedor')
  const [showPassword, setShowPassword] = useState(false)
  const [values, setValues] = useState({
    username: '',
    password: '',
  })

  useEffect(() => {
    const user = getStoredUser()

    if (user?.rol && defaultRouteByRole[user.rol]) {
      navigate(defaultRouteByRole[user.rol], { replace: true })
    }
  }, [navigate])

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const handleLogin = (event) => {
    event.preventDefault()

    const selected = roles.find((role) => role.id === selectedRole)

    setStoredUser({
      rol: selectedRole,
      nombre: selected?.label || 'Portal de proveedores',
    })

    navigate(defaultRouteByRole[selectedRole], { replace: true })
  }

  return (
    <LoginView
      roles={roles}
      selectedRole={selectedRole}
      setSelectedRole={setSelectedRole}
      showPassword={showPassword}
      setShowPassword={setShowPassword}
      values={values}
      onInputChange={handleInputChange}
      onLogin={handleLogin}
    />
  )
}
