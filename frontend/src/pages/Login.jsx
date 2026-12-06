import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLock,
  faPaw,
  faCat,
  faHeart,
  faRightToBracket,
} from "@fortawesome/free-solid-svg-icons";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import Context from "../context/Contexto.jsx";
import Swal from "sweetalert2";
import { api } from "../services/api";
import { patronEmail } from "../utils/validaciones";

const Login = () => {
  const { login } = useContext(Context);
  const [cargando, setCargando] = useState(false);
  const navegacion = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const validacion = {
    email: {
      required: "El correo electrónico es requerido",
      pattern: patronEmail,
    },
    password: { required: "El campo contraseña es requerido" },
  };

  const onSubmit = async (data) => {
    setCargando(true);
    try {
      const respuesta = await api("/login", { method: "POST", body: data });
      login(respuesta); // { user, token }
      await Swal.fire({
        icon: "success",
        title: "¡Acceso correcto!",
        text: `Bienvenido, ${respuesta.user.name}`,
        timer: 1200,
        showConfirmButton: false,
      });
      navegacion("/", { replace: true });
    } catch (error) {
      Swal.fire({ icon: "error", title: "No se pudo iniciar sesión", text: error.message });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="decoracion-superior">
          <FontAwesomeIcon icon={faPaw} />
          <FontAwesomeIcon icon={faHeart} />
          <FontAwesomeIcon icon={faPaw} />
        </div>

        <FontAwesomeIcon icon={faCat} className="gatito-principal" />

        <h1>Iniciar sesión</h1>
        <hr />
        <p className="mensaje-gatitos">¡Qué gusto verte de nuevo!</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <div className="input-group">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Ingresa tu correo"
                {...register("email", validacion.email)}
              />
            </div>
            {errors.email && <small className="text-danger">{errors.email.message}</small>}
          </div>

          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <div className="input-group">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faLock} />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Ingresa tu contraseña"
                {...register("password", validacion.password)}
              />
            </div>
            {errors.password && <small className="text-danger">{errors.password.message}</small>}
          </div>

          <div className="d-grid mt-4">
            <button type="submit" className="btn btn-primary" disabled={cargando}>
              <FontAwesomeIcon icon={faRightToBracket} /> {cargando ? "Entrando..." : "Iniciar sesión"}
            </button>
          </div>

          <hr />

          <div className="botones-home">
            <NavLink to="/registro" className="btn btn-primary">
              Registrarse
            </NavLink>
            <NavLink to="/" className="btn btn-primary">
              Home
            </NavLink>
          </div>
        </form>

        <div className="decoracion-inferior">
          <FontAwesomeIcon icon={faPaw} />
          <FontAwesomeIcon icon={faCat} />
          <FontAwesomeIcon icon={faPaw} />
        </div>
      </div>
    </div>
  );
};

export default Login;
