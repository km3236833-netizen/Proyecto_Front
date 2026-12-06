import CrudPagina from "../components/CrudPagina";
import BannerSeccion from "../components/BannerSeccion";

export const campos = [
  { nombre: "nombre", etiqueta: "Nombre", min: 2, max: 50 },
  { nombre: "raza", etiqueta: "Raza", min: 2, max: 50 },
  { nombre: "edad", etiqueta: "Edad", tipo: "number", entero: true, minNum: 0, maxNum: 30 },
  { nombre: "color", etiqueta: "Color", min: 2, max: 30 },
  { nombre: "descripcion", etiqueta: "Descripción", max: 500, requerido: false },
];

const Gatos = () => (
  <CrudPagina
    titulo="Gatos"
    ruta="/gatos"
    campos={campos}
    etiquetaItem="gato"
    encabezado={<BannerSeccion tipo="gatos" />}
  />
);

export default Gatos;
