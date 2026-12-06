import CrudPagina from "../components/CrudPagina";
import BannerSeccion from "../components/BannerSeccion";

export const campos = [
  { nombre: "titulo", etiqueta: "Título", min: 2, max: 150 },
  { nombre: "autor", etiqueta: "Autor", min: 2, max: 100 },
  { nombre: "genero", etiqueta: "Género", min: 2, max: 50 },
  {
    nombre: "year_publicacion",
    etiqueta: "Año",
    tipo: "number",
    entero: true,
    minNum: 1000,
    maxNum: new Date().getFullYear(),
  },
];

const Libros = () => (
  <CrudPagina
    titulo="Libros"
    ruta="/libros"
    campos={campos}
    etiquetaItem="libro"
    encabezado={<BannerSeccion tipo="libros" />}
  />
);

export default Libros;
