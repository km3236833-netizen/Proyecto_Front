import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router-dom";
import Contexto from "../context/Contexto.jsx";
import { useContext } from "react";
import Swal from "sweetalert2";

import { faPaw, faCat, faHeart, faFish } from "@fortawesome/free-solid-svg-icons";

const Home = () => {
  const { usuario, esAdmin, cerrarSesion } = useContext(Contexto);

  const logout = async () => {
    await cerrarSesion();
    Swal.fire({
      icon: "success",
      title: "¡Hasta luego!",
      text: "Has cerrado sesión correctamente.",
    });
  };

  return (
    <div className="home-page">
      <div className="home-card">
        <div className="decoracion-superior">
          <FontAwesomeIcon icon={faPaw} />
          <FontAwesomeIcon icon={faHeart} />
          <FontAwesomeIcon icon={faPaw} />
        </div>

        <FontAwesomeIcon icon={faCat} className="gatito-principal" />

        <h1>¡Bienvenido!</h1>

        <p>
          {usuario
            ? `Hola, ${usuario.user?.name}! (${esAdmin ? "administrador" : "cliente"})`
            : "¡Bienvenido a nuestra comunidad de gatitos!"}
        </p>

        <hr />

        <p className="mensaje-gatitos">
          Un espacio lleno de ternura, gatitos y patitas.
        </p>

        <div className="gatitos-decorativos">
          <FontAwesomeIcon icon={faCat} />
          <FontAwesomeIcon icon={faPaw} />
          <FontAwesomeIcon icon={faFish} />
          <FontAwesomeIcon icon={faCat} />
          <FontAwesomeIcon icon={faHeart} />
        </div>

        <div className="botones-home">
          {!usuario ? (
            <>
              <NavLink to="/login" className="btn btn-primary">
                Iniciar Sesión
              </NavLink>
              <NavLink to="/registro" className="btn btn-primary">
                Registrarse
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/panel" className="btn btn-success">
                {esAdmin ? "Panel admin" : "Mi panel"}
              </NavLink>
              <NavLink to="/libros" className="btn btn-primary">
                Libros
              </NavLink>
              <NavLink to="/gatos" className="btn btn-primary">
                Gatos
              </NavLink>
              <NavLink to="/dramas" className="btn btn-primary">
                Dramas chinos
              </NavLink>
              <button className="btn btn-danger" onClick={logout}>
                Cerrar Sesión
              </button>
            </>
          )}
        </div>

        <div className="huellitas-inferiores">
          <FontAwesomeIcon icon={faPaw} />
          <FontAwesomeIcon icon={faPaw} />
          <FontAwesomeIcon icon={faPaw} />
        </div>
      </div>
    </div>
  );
};

export default Home;
