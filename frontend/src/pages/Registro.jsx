import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import Contexto from "../context/Contexto.jsx";
import { api } from "../services/api";
import { validarPassword, patronEmail, textoValido } from "../utils/validaciones";

import {
  faPaw,
  faCat,
  faHeart,
  faUser,
  faEnvelope,
  faLock,
  faCalendar,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

function Registro() {
  const { login } = useContext(Contexto);
  const [cargando, setCargando] = useState(false);
  const navegacion = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setCargando(true);
    try {
      const respuesta = await api("/register", { method: "POST", body: data });
      login(respuesta); // el registro ya devuelve { user, token }
      await Swal.fire({
        icon: "success",
        title: "¡Cuenta creada!",
        text: `Bienvenido, ${respuesta.user.name}`,
        timer: 1500,
        showConfirmButton: false,
      });
      navegacion("/", { replace: true });
    } catch (error) {
      Swal.fire({ icon: "error", title: "No se pudo registrar", text: error.message });
    } finally {
      setCargando(false);
    }
  };

  const Error = ({ campo }) =>
    errors[campo] ? <small className="text-danger">{errors[campo].message}</small> : null;

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="decoracion-superior">
          <FontAwesomeIcon icon={faPaw} />
          <FontAwesomeIcon icon={faHeart} />
          <FontAwesomeIcon icon={faPaw} />
        </div>

        <FontAwesomeIcon icon={faCat} className="gatito-principal" />

        <h1>Crear cuenta</h1>
        <hr />
        <p className="mensaje-gatitos">¡Únete a nuestro mundo de gatitos!</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <div className="input-group">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faUser} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Ingresa tu nombre"
                {...register("name", { required: "El nombre es requerido", validate: textoValido("El nombre") })}
              />
            </div>
            <Error campo="name" />
          </div>

          <div className="mb-3">
            <label className="form-label">Apellido paterno</label>
            <input
              type="text"
              className="form-control"
              placeholder="Apellido paterno"
              {...register("apellido_paterno", { required: "El apellido paterno es requerido", validate: textoValido("El apellido paterno") })}
            />
            <Error campo="apellido_paterno" />
          </div>

          <div className="mb-3">
            <label className="form-label">Apellido materno</label>
            <input
              type="text"
              className="form-control"
              placeholder="Apellido materno"
              {...register("apellido_materno", { required: "El apellido materno es requerido", validate: textoValido("El apellido materno") })}
            />
            <Error campo="apellido_materno" />
          </div>

          <div className="mb-3">
            <label className="form-label">Fecha de nacimiento</label>
            <div className="input-group">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faCalendar} />
              </span>
              <input
                type="date"
                className="form-control"
                {...register("fecha_nacimiento", { required: "La fecha de nacimiento es requerida" })}
              />
            </div>
            <Error campo="fecha_nacimiento" />
          </div>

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
                {...register("email", {
                  required: "El correo es requerido",
                  pattern: patronEmail,
                })}
              />
            </div>
            <Error campo="email" />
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
                placeholder="Crea una contraseña"
                {...register("password", {
                  required: "La contraseña es requerida",
                  validate: validarPassword,
                })}
              />
            </div>
            <Error campo="password" />
            <div className="form-text">
              Mínimo 8 caracteres, con mayúscula, minúscula, número y símbolo.
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Confirmar contraseña</label>
            <div className="input-group">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faLock} />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Repite tu contraseña"
                {...register("password_confirmation", {
                  required: "Confirma tu contraseña",
                  validate: (v) => v === watch("password") || "Las contraseñas no coinciden",
                })}
              />
            </div>
            <Error campo="password_confirmation" />
          </div>

          <button type="submit" className="btn btn-primary" disabled={cargando}>
            <FontAwesomeIcon icon={faUserPlus} /> {cargando ? "Registrando..." : "Registrarse"}
          </button>

          <hr />

          <div className="botones-home">
            <NavLink to="/login" className="btn btn-primary">
              Iniciar Sesión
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
}

export default Registro;
