import "./errorMessage.css";

export function ErrorMessage({ message, onReload }) {
    return (
        <div className="error-container">
            <h2>Ocurrió un error</h2>
            <p>{message || "Algo salió mal. Intenta nuevamente."}</p>
            <button className="reload-button" onClick={onReload}>
                Volver a cargar
            </button>
        </div>
    );
};

