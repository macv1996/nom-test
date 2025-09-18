import { useState } from "react";

import { useAuthContext } from "../../context/AuthContext"
import "./loginPage.css";
import { loginService } from "../../services/authService";

export function LoginPage() {
  const { login } = useAuthContext();

  const [email, setEmail] = useState("m.cuastumal@icnsas.com");
  const [password, setPassword] = useState("mario123");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await loginService(email, password);         
      login(data);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
  <div className="login-container">
    <div className="login-card">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleLogin}>
        <label>Correo Electrónico</label>
        <input
          type="email"
          placeholder="email@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Contraseña</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Ingresar</button>
      </form>
      
      <div className="social-login">
        <button className="btn-google">
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" />
          Google
        </button>

        <button className="btn-github">
          <img src="https://www.svgrepo.com/show/512317/github-142.svg" alt="GitHub" />
          GitHub
        </button>

        <button className="btn-facebook">
          <img src="https://www.svgrepo.com/show/303114/facebook-3-logo.svg" alt="Facebook" />
          Facebook
        </button>
      </div>

      <p>¿No tienes cuenta? <a href="#">Regístrate</a></p>
    </div>
    <div className="ByMario">MΛRIØ™</div>
  </div>
);
}
