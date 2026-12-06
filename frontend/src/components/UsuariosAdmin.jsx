import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import Contexto from "../context/Contexto.jsx";
import { api } from "../services/api";
import { validarPassword, patronEmail, textoValido } from "../utils/validaciones";

const vacio = {
  name: "",
  apellido_paterno: "",
  apellido_materno: "",
  fecha_nacimiento: "",
  email: "",
  role: "cliente",
  password: "",
};

const UsuariosAdmin = () => {
  const { usuario } = useContext(Contexto);
  const yo = usuario.user;

  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: vacio });

  const cargar = async () => {
    try {
      setUsuarios(await api("/usuarios"));
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: error.message });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const cancelar = () => {
    setEditandoId(null);
    reset(vacio);
  };

  const editar = (u) => {
    setEditandoId(u.id);
    reset({
      name: u.name ?? "",
      apellido_paterno: u.apellido_paterno ?? "",
      apellido_materno: u.apellido_materno ?? "",
      fecha_nacimiento: u.fecha_nacimiento ? u.fecha_nacimiento.slice(0, 10) : "",
      email: u.email,
      role: u.role,
      password: "",
    });
  };

  const onSubmit = async (data) => {
    const body = { ...data };
    if (editandoId) {
      if (!body.password) delete body.password; // vacío = no cambiar
      if (editandoId === yo.id) delete body.role; // no puede cambiar su propio rol
    }

    try {
      if (editandoId) {
        const actualizado = await api(`/usuarios/${editandoId}`, { method: "PUT", body });
        // si el admin se editó a sí mismo, refresca los datos guardados en sesión
        if (actualizado.id === yo.id) {
          const sesion = JSON.parse(localStorage.getItem("usuario"));
          localStorage.setItem("usuario", JSON.stringify({ ...sesion, user: actualizado }));
        }
      } else {
        await api("/usuarios", { method: "POST", body });
      }
      Swal.fire({
        icon: "success",
        title: editandoId ? "Usuario actualizado" : "Usuario creado",
        timer: 1200,
        showConfirmButton: false,
      });
      cancelar();
      cargar();
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: error.message });
    }
  };

  const eliminar = async (u) => {
    const { isConfirmed } = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar usuario?",
      text: u.email,
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });
    if (!isConfirmed) return;

    try {
      await api(`/usuarios/${u.id}`, { method: "DELETE" });
      cargar();
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: error.message });
    }
  };

  const q = busqueda.toLowerCase();
  const visibles = usuarios.filter((u) =>
    [u.name, u.apellido_paterno, u.apellido_materno, u.email, u.role].some((v) =>
      String(v ?? "").toLowerCase().includes(q)
    )
  );

  const msg = (campo) =>
    errors[campo] && <small className="text-danger">{errors[campo].message}</small>;

  return (
    <>
      <form className="row g-2 mb-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="col-md-4">
          <input className="form-control" placeholder="Nombre"
            {...register("name", { required: "Nombre requerido", validate: textoValido("El nombre") })} />
          {msg("name")}
        </div>
        <div className="col-md-4">
          <input className="form-control" placeholder="Apellido paterno"
            {...register("apellido_paterno", { required: "Apellido paterno requerido", validate: textoValido("El apellido paterno") })} />
          {msg("apellido_paterno")}
        </div>
        <div className="col-md-4">
          <input className="form-control" placeholder="Apellido materno"
            {...register("apellido_materno", { required: "Apellido materno requerido", validate: textoValido("El apellido materno") })} />
          {msg("apellido_materno")}
        </div>
        <div className="col-md-4">
          <input type="date" className="form-control"
            {...register("fecha_nacimiento", { required: "Fecha de nacimiento requerida" })} />
          {msg("fecha_nacimiento")}
        </div>
        <div className="col-md-4">
          <input type="email" className="form-control" placeholder="Correo"
            {...register("email", { required: "Correo requerido", pattern: patronEmail })} />
          {msg("email")}
        </div>
        <div className="col-md-4">
          <select className="form-select" disabled={editandoId === yo.id} {...register("role")}>
            <option value="cliente">cliente</option>
            <option value="admin">admin</option>
          </select>
        </div>
        <div className="col-md-6">
          <input
            type="password"
            className="form-control"
            placeholder={editandoId ? "Nueva contraseña (vacío = no cambiar)" : "Contraseña"}
            {...register("password", {
              required: editandoId ? false : "Contraseña requerida",
              validate: (v) => (!v && editandoId ? true : validarPassword(v)),
            })}
          />
          {msg("password")}
          <div className="form-text">Mínimo 8 caracteres, con mayúscula, minúscula, número y símbolo.</div>
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-success me-2">
            {editandoId ? "Guardar cambios" : "Agregar usuario"}
          </button>
          {editandoId && (
            <button type="button" className="btn btn-secondary" onClick={cancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <input
        className="form-control mb-3"
        placeholder="Buscar por nombre, correo o rol..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {cargando ? (
        <h5 className="text-center">Cargando usuarios...</h5>
      ) : visibles.length === 0 ? (
        <h5 className="text-center">No hay usuarios</h5>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Nacimiento</th>
                <th>Rol</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visibles.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name} {u.apellido_paterno} {u.apellido_materno}</td>
                  <td>{u.email}</td>
                  <td>{u.fecha_nacimiento ? u.fecha_nacimiento.slice(0, 10) : "-"}</td>
                  <td>
                    <span className={`badge ${u.role === "admin" ? "bg-danger" : "bg-info"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="text-end text-nowrap">
                    <button className="btn btn-sm btn-warning me-2" onClick={() => editar(u)}>
                      Editar
                    </button>
                    {u.id === yo.id ? (
                      <span className="badge bg-secondary">Tú</span>
                    ) : (
                      <button className="btn btn-sm btn-danger" onClick={() => eliminar(u)}>
                        Eliminar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default UsuariosAdmin;
