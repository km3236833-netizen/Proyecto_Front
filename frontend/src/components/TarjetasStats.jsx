import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Contexto from "../context/Contexto.jsx";
import { api } from "../services/api";

const TarjetasStats = () => {
  const { cerrarSesion } = useContext(Contexto);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api("/stats")
      .then(setStats)
      .catch((error) => {
        if (error.status === 401) cerrarSesion();
      });
  }, []);

  const tarjetas = [
    { clave: "libros", titulo: "Libros", ruta: "/libros" },
    { clave: "gatos", titulo: "Gatos", ruta: "/gatos" },
    { clave: "dramas", titulo: "Dramas chinos", ruta: "/dramas" },
  ];

  return (
    <div className="row mb-4">
      {tarjetas.map((t) => (
        <div className="col-md-4 mb-3" key={t.clave}>
          <div className="card shadow-sm text-center h-100">
            <div className="card-body">
              <h6 className="text-muted">{t.titulo}</h6>
              <h2>{stats ? stats[t.clave] : "…"}</h2>
              <NavLink to={t.ruta} className="btn btn-sm btn-primary">
                Abrir
              </NavLink>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TarjetasStats;
