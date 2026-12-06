import { useContext } from "react";
import Contexto from "../context/Contexto.jsx";
import PanelAdmin from "./PanelAdmin";
import PanelCliente from "./PanelCliente";

// Muestra el panel que corresponde al rol del usuario
const Panel = () => {
  const { esAdmin } = useContext(Contexto);
  return esAdmin ? <PanelAdmin /> : <PanelCliente />;
};

export default Panel;
