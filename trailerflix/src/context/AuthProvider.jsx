import { useEffect, useState } from "react"
import { AuthContext } from "../context/AuthContext"

const URL_USUARIOS = "/data/usuarios.json"

export default function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [users, setUsers] = useState([])
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    fetch(URL_USUARIOS)
      .then(response => response.json())
      .then(data => {
        if (data.users && Array.isArray(data.users)) setUsers(data.users)
      })
      .catch(error => console.error("Error al cargar usuarios", error))
  }, [])

  useEffect(() => {
    const savedUsername = localStorage.getItem("usuario")
    if (savedUsername && users.length > 0) {
      const user = users.find(u => u.username === savedUsername)
      setIsLoggedIn(true)
      setCurrentUser(user.username)
    }
  }, [users])

  const handleLogin = (e) => {
    e.preventDefault()
    const foundUser = users.find(
      (u) => u.username === userName && u.password === password
    )
    if (foundUser) {
      setIsLoggedIn(true)
      setCurrentUser(foundUser.username)
      localStorage.setItem("usuario", foundUser.username)
      setUserName("")
      setPassword("")
    } else {
      alert("Usuario o contrasea incorrectos")
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentUser(null)
    localStorage.removeItem("usuario")
  }
  return (
    <AuthContext.Provider value={{
      isLoggedIn,
      users,
      userName,
      password,
      currentUser,
      setUserName,
      setPassword,
      handleLogin,
      handleLogout
    }}>
      {children}
    </AuthContext.Provider>
  )
}
