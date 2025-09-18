import "./profilePage.css";
import { useAuthContext } from "../../context/AuthContext";

export function ProfilePage() {
  const {  userData } = useAuthContext()
  return (
    <div className="profile-container">
      <div className="main-content">
        <h1 className="title">Informacion</h1>
        
        <div className="cards">
          <div className="card">
            <h2>Empresa</h2>
            <p>Instituto Cancerologico de Nariño</p>
          </div>
          <div className="card">
            <h2>Nombre</h2>
            <p>{userData.name}</p>
          </div>
          <div className="card">
            <h2>Email</h2>
            <p>{userData.email}</p>
          </div>
        </div>
      <p>Accede a tus desprendibles: descárgalos o envialos a tu correo</p>
      </div>
      <div className="ByMario">MΛRIØ™</div>
    </div>
  );
}
