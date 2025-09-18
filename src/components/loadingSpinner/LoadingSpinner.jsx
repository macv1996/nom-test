import "./loadingSpinner.css";

export function LoadingSpinner({ text = "Cargando..." }) {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <span className="loading-text">{text}</span>
    </div>
  );
}
