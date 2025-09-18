import React from "react";
import "./successMessage.css";

export function SuccessMessage ({ message = "¡Operación realizada con éxito!", goTo }) {
  return (
    <div className="success-container">
      <div className="success-box">
        <div className="success-icon">✔</div>
        <p className="success-message">{message}</p>
        <button className="success-button" onClick={goTo}>
          Volver al inicio
        </button>
      </div>
    </div>
  );
};

