import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { FaHome, FaUpload, FaDownload, FaSignOutAlt } from "react-icons/fa";
import { useAuthContext } from "../../context/AuthContext";
import logo from '../../assets/logoicn.png';
import "./homePage.css";

export function HomePage() {
  const navigate = useNavigate();
  const { logout, userData } = useAuthContext();

  const routes = [
    { path: '', label: 'Profile', icon: <FaHome /> },
    { path: 'download', label: 'Download', icon: <FaDownload /> },
    { path: 'upload', label: 'Upload', icon: <FaUpload />, disabled: userData.role !== 'employee' },
  ];

  return (
    <div className="home-container">
      <div className="home-card">
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <figure className="sidebar-nav-figure" >
              <img src={logo} alt="Logo" />
            </figure>
            <ul className="sidebar-nav-ul">
              {routes.map((route) => (
                <li
                  key={route.path}
                  className={`sidebar-nav-li ${route.disabled ? 'disabled' : ''}`}
                  onClick={() => !route.disabled && navigate(route.path)}
                >
                  <div>{route.icon} {route.label}</div>
                </li>
              ))}
            </ul>
          </nav>
          <div className="sidebar-div" onClick={() => { logout() }}><FaSignOutAlt /> Cerrar sesión</div>
        </aside>

        <Outlet />

      </div>
      <div className="ByMario">MΛRIØ™</div>
    </div>
  );
}
