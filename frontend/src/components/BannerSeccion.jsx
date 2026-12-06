import { leerImagenes } from "../utils/imagenes";

// Encabezado con imagen para las secciones de libros, gatos y dramas.
// Si subiste una imagen en Configuración (panel admin) se usa esa; si no, la de public/img.
const BannerSeccion = ({ tipo }) => {
  const imgs = leerImagenes();
  const base = import.meta.env.BASE_URL;

  if (tipo === "libros") {
    return (
      <div className="banner-seccion">
        <img src={imgs.libros || `${base}img/libro.svg`} alt="Libros" className="banner-img" />
      </div>
    );
  }

  if (tipo === "gatos") {
    return (
      <div className="banner-seccion">
        <img src={imgs.gatos || `${base}img/gatito.svg`} alt="Gatito" className="banner-img" />
      </div>
    );
  }

  // dramas
  return (
    <div className="banner-seccion">
      {imgs.dramas ? (
        <img src={imgs.dramas} alt="Cheng Yi" className="banner-img" />
      ) : (
        <div className="banner-img banner-avatar">CY</div>
      )}
      <div>
        <h5>Cheng Yi (成毅)</h5>
        <p className="mb-1 text-muted">
          Actor y cantante chino, nacido el 17 de mayo de 1990 en Huaihua, Hunan.
        </p>
        <p className="mb-0 text-muted">
          <strong>Dramas:</strong> Noble Aspirations (2016), The Lost Tomb 2 (2019), The Promise
          of Chang'an (2020), Draw the Line (2022) y Mysterious Lotus Casebook (2023).
        </p>
      </div>
    </div>
  );
};

export default BannerSeccion;
