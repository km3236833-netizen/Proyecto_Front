import CrudPagina from "../components/CrudPagina";
import BannerSeccion from "../components/BannerSeccion";

export const campos = [
  { nombre: "titulo", etiqueta: "Título", min: 2, max: 150 },
  { nombre: "anio", etiqueta: "Año", tipo: "number", entero: true, minNum: 1950, maxNum: new Date().getFullYear() + 2 },
  { nombre: "episodios", etiqueta: "Episodios", tipo: "number", entero: true, minNum: 1, maxNum: 200 },
  { nombre: "genero", etiqueta: "Género", min: 2, max: 50 },
  { nombre: "actor_principal", etiqueta: "Actor principal", min: 2, max: 100 },
  { nombre: "calificacion", etiqueta: "Calificación (0-10)", tipo: "number", minNum: 0, maxNum: 10, requerido: false },
];

const Dramas = () => (
  <CrudPagina
    titulo="Dramas chinos"
    ruta="/dramas"
    campos={campos}
    etiquetaItem="drama"
    encabezado={<BannerSeccion tipo="dramas" />}
  />
);

export default Dramas;
