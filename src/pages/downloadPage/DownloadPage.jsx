import { useNavigate } from 'react-router-dom';
import "./downloadPage.css";
import { useState } from "react";
import { RiFileDownloadLine, RiMailSendLine } from "react-icons/ri";
import { useAuthContext } from "../../context/AuthContext";
import { SuccessMessage } from "../../components/successMessagejsx/SuccessMessage";
import { ErrorMessage } from "../../components/errorMessage/ErrorMessage";
import { LoadingSpinner } from "../../components/loadingSpinner/LoadingSpinner";
import { fetchDocument } from '../../services/documentService';

export function DownloadPage() {

  const { accessToken } = useAuthContext()
  const navigate = useNavigate();

  const [mount, setMount] = useState("");
  const [year, setYear] = useState("");

  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const goToAbout = () => {
    setError(false);
    setSuccess(false);
    setLoading(false);
    navigate("/home/download");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    const action = e.nativeEvent.submitter.name;
    try {
      await fetchDocument({ accessToken, mount, year }, action);
      setLoading(false)
      setSuccess(true)
    } catch (err) {
      setError(true)
      setLoading(false)
      console.error("Error:", err.message);
    } finally {
      setMount("")
      setYear("")
    } 
  };


  return (
    <div className="download-container">
      <div className="download-card">
        {success && <SuccessMessage message="Documento generado correctamente." goTo={goToAbout} />}
        {error && <ErrorMessage message="Error al generar documento. Inténtalo de nuevo." onReload={goToAbout} />}
        {loading && <LoadingSpinner text="Procesando ..." />}


        {!loading && !error && !success &&
          <form onSubmit={handleSubmit}>
            <h2>Desprendible de nómina</h2>

            <label>Mes</label>
            <select className="download-select" value={mount} onChange={(e) => setMount(e.target.value)} required>
              <option value="">Selecciona un mes</option>
              <option value="01">Enero</option>
              <option value="02">Febrero</option>
              <option value="03">Marzo</option>
              <option value="04">Abril</option>
              <option value="05">Mayo</option>
              <option value="06">Junio</option>
              <option value="07">Julio</option>
              <option value="08">Agosto</option>
              <option value="09">Septiembre</option>
              <option value="10">Octubre</option>
              <option value="11">Noviembre</option>
              <option value="12">Diciembre</option>
            </select>

            <label>Año</label>
            <select className="download-select" value={year} onChange={(e) => setYear(e.target.value)} required>
              <option value="">Selecciona un año</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>

            <button type="submit" className='btn-send' name="send" onClick={() => console.log("Enviar:")}>Enviar <RiMailSendLine /> </button>
            <button type="submit" className='btn-download' name="download" onClick={() => console.log("Descargar:")}>Descargar <RiFileDownloadLine /> </button>


          </form>
        }
      </div>
      <div className="ByMario">MΛRIØ™</div>
    </div>
  );
}
