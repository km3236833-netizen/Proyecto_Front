import { useContext } from "react";
import { NavLink } from "react-router-dom";
import Contexto from "../context/Contexto.jsx";
import TarjetasStats from "../components/TarjetasStats";

const PanelCliente = () => {
  const { usuario } = useContext(Contexto);
  const u = usuario.user;

  return (
    <div className="panel-page">
    <div className="panel-card">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Mi panel</h1>
        <NavLink to="/" className="btn btn-primary">Home</NavLink>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">Mis datos</h5>
          <p className="mb-1"><strong>Nombre:</strong> {u.name} {u.apellido_paterno} {u.apellido_materno}</p>
          <p className="mb-1"><strong>Correo:</strong> {u.email}</p>
          <p className="mb-0"><strong>Rol:</strong> <span className="badge bg-info">cliente</span></p>
        </div>
      </div>

      <h5>Catálogos disponibles</h5>
      <p className="text-muted">Como cliente puedes consultar la información, pero no modificarla.</p>
      <TarjetasStats />
    </div>
    </div>
  );
};

export default PanelCliente;
