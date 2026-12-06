import { useState } from "react";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import { api } from "../services/api";
import { leerImagenes, guardarImagen, quitarImagen, redimensionar } from "../utils/imagenes";

const IMAGENES = [
  { tipo: "perfil", titulo: "Foto del panel (perfil)" },
  { tipo: "dramas", titulo: "Imagen de Dramas chinos (Cheng Yi)" },
  { tipo: "gatos", titulo: "Imagen de Gatos (gatito)" },
  { tipo: "libros", titulo: "Imagen de Libros" },
];

const APIS = [
  { nombre: "Libros", ruta: "/libros", pantalla: "/libros" },
  { nombre: "Gatos", ruta: "/gatos", pantalla: "/gatos" },
  { nombre: "Dramas chinos", ruta: "/dramas", pantalla: "/dramas" },
];

const escapar = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ConfiguracionAdmin = () => {
  const [imgs, setImgs] = useState(leerImagenes());

  const elegir = async (tipo, archivo) => {
    if (!archivo) return;
    try {
      guardarImagen(tipo, await redimensionar(archivo));
      setImgs(leerImagenes());
    } catch {
      Swal.fire({ icon: "error", title: "No se pudo guardar la imagen", text: "Prueba con otra imagen más pequeña." });
    }
  };

  const quitar = (tipo) => {
    quitarImagen(tipo);
    setImgs(leerImagenes());
  };

  const verJson = async (ruta) => {
    try {
      const datos = await api(ruta);
      Swal.fire({
        title: `GET ${ruta}`,
        width: 700,
        html: `<pre style="text-align:left;max-height:50vh;overflow:auto;font-size:12px">${escapar(
          JSON.stringify(datos, null, 2)
        )}</pre>`,
      });
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: error.message });
    }
  };

  return (
    <>
      <h4>Imágenes</h4>
      <p className="text-muted">Se guardan solo en este navegador.</p>
      <div className="row mb-4">
        {IMAGENES.map((i) => (
          <div className="col-md-3 mb-3" key={i.tipo}>
            <div className="card h-100 text-center shadow-sm">
              <div className="card-body">
                <h6>{i.titulo}</h6>
                {imgs[i.tipo] ? (
                  <img src={imgs[i.tipo]} alt={i.titulo} className="config-preview" />
                ) : (
                  <div className="config-preview config-vacio">Sin imagen</div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="form-control form-control-sm mt-3"
                  onChange={(e) => elegir(i.tipo, e.target.files[0])}
                />
                {imgs[i.tipo] && (
                  <button className="btn btn-sm btn-secondary mt-2" onClick={() => quitar(i.tipo)}>
                    Quitar
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h4>Mis APIs</h4>
      <p className="text-muted">
        Base: <code>{import.meta.env.VITE_API_URL}</code>. Requieren token, por eso en el
        navegador sin sesión responden 401.
      </p>
      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>API</th>
              <th>Endpoint</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {APIS.map((a) => (
              <tr key={a.ruta}>
                <td>{a.nombre}</td>
                <td><code>{import.meta.env.VITE_API_URL}{a.ruta}</code></td>
                <td className="text-end text-nowrap">
                  <button className="btn btn-sm btn-info me-2" onClick={() => verJson(a.ruta)}>
                    Ver JSON
                  </button>
                  <NavLink to={a.pantalla} className="btn btn-sm btn-primary">
                    Abrir pantalla
                  </NavLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ConfiguracionAdmin;
