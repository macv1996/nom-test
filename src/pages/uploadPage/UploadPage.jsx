import { useState } from "react";
import { LoadingSpinner } from "../../components/loadingSpinner/LoadingSpinner";
import { ErrorMessage } from "../../components/errorMessage/ErrorMessage";
import { SuccessMessage } from "../../components/successMessagejsx/SuccessMessage";
import { useNavigate } from "react-router-dom";
import "./uploadPage.css";
import { useAuthContext } from "../../context/AuthContext";
import { uploadDocuments } from "../../services/documentService";


export function UploadPage() {

  const navigate = useNavigate();
  const { accessToken } = useAuthContext()

  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [mount, setMount] = useState("");
  const [year, setYear] = useState("");
  const [files, setFiles] = useState([]);

  const goToAbout = () => {
    setError(false);
    setSuccess(false);
    setLoading(false);
    navigate("/home/upload");
  };

  const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files).filter(file => file.size > 0);
    setFiles(selectedFiles);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setLoading(true);    
    try {
      const rta = await uploadDocuments(files, { year, mount, accessToken });
      setMessage(rta.message)
      setLoading(false);
      setSuccess(true);
    } catch {
      setLoading(false);
      setError(true);
    } finally {
      setFiles([]); 
      setMount("");
      setYear("");
    }
  }

  return (
    <div className="upload-container">
      <div className="upload-card">

        {success && <SuccessMessage message="Documentos cargados correctamente." goTo={goToAbout} />}
        {error && <ErrorMessage message={message} onReload={goToAbout} />}
        {loading && <LoadingSpinner text="Subiendo archivos..." />}

        {!loading && !error && !success &&
          <form >
            <h2>Cargar documentos</h2>

            <label className="form-label" >Mes</label>
            <select className="upload-select" value={mount} onChange={(e) => setMount(e.target.value)} required>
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

            <label className="form-label">Año</label>
            <select className="upload-select" value={year} onChange={(e) => setYear(e.target.value)} required>
              <option value="">Selecciona un año</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>

            <label className="file-upload">
              <input
                type="file"
                webkitdirectory="true"
                multiple
                onChange={handleChange}
                hidden
              />
              {files.length > 0
                ? `📂 ${files.length} archivo${files.length > 1 ? "s" : ""} cargado${files.length > 1 ? "s" : ""}`
                : "📂 Seleccionar carpeta"}
            </label>

            <button type='button' disabled={!mount || !year || files.length === 0 || loading} onClick={handleUpload} >
              Subir carpeta
            </button>

          </form>
        }
      </div>
      <div className="ByMario">MΛRIØ™</div>
    </div>
  );
}
