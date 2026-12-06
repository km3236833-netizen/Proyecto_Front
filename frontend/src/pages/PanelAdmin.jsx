import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";
import Contexto from "../context/Contexto.jsx";
import TarjetasStats from "../components/TarjetasStats";
import UsuariosAdmin from "../components/UsuariosAdmin";
import ConfiguracionAdmin from "../components/ConfiguracionAdmin";
import BannerSeccion from "../components/BannerSeccion";
import CrudPagina from "../components/CrudPagina";
import { leerImagenes } from "../utils/imagenes";
import { campos as camposLibros } from "./Libros";
import { campos as camposGatos } from "./Gatos";
import { campos as camposDramas } from "./Dramas";

const pestanas = [
  { id: "usuarios", titulo: "Usuarios" },
  { id: "libros", titulo: "Libros" },
  { id: "gatos", titulo: "Gatos" },
  { id: "dramas", titulo: "Dramas chinos" },
  { id: "config", titulo: "Configuración" },
];

const PanelAdmin = () => {
  const { usuario } = useContext(Contexto);
  const [activa, setActiva] = useState("usuarios");
  const perfil = leerImagenes().perfil;

  return (
    <div className="panel-page">
      <div className="panel-card">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div className="d-flex align-items-center gap-3">
            {perfil ? (
              <img src={perfil} alt="Perfil" className="panel-avatar" />
            ) : (
              <div className="panel-avatar panel-avatar-icono">
                <FontAwesomeIcon icon={faGear} />
              </div>
            )}
            <h1>Panel de administrador</h1>
          </div>
          <NavLink to="/" className="btn btn-primary">Home</NavLink>
        </div>

        <p className="text-muted">
          Sesión como <strong>{usuario.user.email}</strong>. Aquí puedes consultar, agregar,
          editar y eliminar.
        </p>

        <TarjetasStats key={activa} />

        <ul className="nav nav-tabs mb-3">
          {pestanas.map((p) => (
            <li className="nav-item" key={p.id}>
              <button
                className={`nav-link ${activa === p.id ? "active" : ""}`}
                onClick={() => setActiva(p.id)}
              >
                {p.titulo}
              </button>
            </li>
          ))}
        </ul>

        {activa === "usuarios" && <UsuariosAdmin />}
        {activa === "libros" && (
          <CrudPagina
            embebido
            titulo="Libros"
            ruta="/libros"
            campos={camposLibros}
            etiquetaItem="libro"
            encabezado={<BannerSeccion tipo="libros" />}
          />
        )}
        {activa === "gatos" && (
          <CrudPagina
            embebido
            titulo="Gatos"
            ruta="/gatos"
            campos={camposGatos}
            etiquetaItem="gato"
            encabezado={<BannerSeccion tipo="gatos" />}
          />
        )}
        {activa === "dramas" && (
          <CrudPagina
            embebido
            titulo="Dramas chinos"
            ruta="/dramas"
            campos={camposDramas}
            etiquetaItem="drama"
            encabezado={<BannerSeccion tipo="dramas" />}
          />
        )}
        {activa === "config" && <ConfiguracionAdmin />}
      </div>
    </div>
  );
};

export default PanelAdmin;
