import useAuth from "../hooks/useAuth"

export default function Login() {
  const {
    isLoggedIn,
    userName,
    password,
    currentUser,
    setUserName,
    setPassword,
    handleLogin,
    handleLogout
  } = useAuth()

  return (
    <div className="login-container">
      {!isLoggedIn ? (
        <form id="loginForm" onSubmit={handleLogin} style={{ display: "block" }}>
          <input
            type="text"
            value={userName}
            id="username"
            placeholder="Usuario"
            onChange={(e) => setUserName(e.target.value)}
            required
          />
          <input
            type="password"
            value={password}
            id="password"
            placeholder="Contraseña"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Ingresar</button>
        </form>
      ) : (
        <div id="userInfo">
          <span id="userNameDisplay">Bienvenido, {currentUser}</span>
          <button onClick={handleLogout} id="logoutBtn">Cerrar sesión</button>
        </div>
      )}
    </div>
  )
}
