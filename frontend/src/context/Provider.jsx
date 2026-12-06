import Contexto from "./Contexto";
import { useReducer } from "react";
import MiReducer from "./MiReducer";
import type from "./type";
import { api } from "../services/api";

// Estado inicial: se recupera la sesión guardada (usuario + token)
const inicio = () => {
  const user = localStorage.getItem("usuario");
  return {
    logged: !!user,
    usuario: user ? JSON.parse(user) : null,
  };
};

const Provider = ({ children }) => {
  const [logeado, dispatch] = useReducer(MiReducer, {}, inicio);

  // Guarda la sesión (datos del usuario + token)
  const login = (sesion) => {
    localStorage.setItem("usuario", JSON.stringify(sesion));
    dispatch({ type: type.login, payload: sesion });
  };

  // Cierra sesión en la API y localmente
  const cerrarSesion = async () => {
    try {
      await api("/logout", { method: "POST" });
    } catch (error) {
      console.log(error); // si el token ya expiró, igual se cierra localmente
    }
    localStorage.removeItem("usuario");
    dispatch({ type: type.logout, payload: null });
  };

  const esAdmin = logeado.usuario?.user?.role === "admin";

  return (
    <Contexto.Provider value={{ ...logeado, esAdmin, login, cerrarSesion }}>
      {children}
    </Contexto.Provider>
  );
};

export default Provider;
