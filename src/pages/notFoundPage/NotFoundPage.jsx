import React from "react";
import { Link } from "react-router-dom";
import "./notFoundPage.css";

export const NotFoundPage = () => (
  <div className="notfound-container">
    <h1 className="notfound-title">Página no encontrada</h1>
    <p className="notfound-text">La ruta que buscas no existe o ha sido movida.</p>
    <Link className="notfound-link" to="/home">
      Ir al inicio
    </Link>
  </div>
);