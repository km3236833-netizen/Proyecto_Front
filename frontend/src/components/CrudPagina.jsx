import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import Contexto from "../context/Contexto.jsx";
import { api } from "../services/api";

// Página CRUD reutilizable.
// campos: [{ nombre, etiqueta, tipo?, requerido? }]
// embebido: true -> sin tarjeta ni encabezado (para usarlo dentro del panel)
const CrudPagina = ({ titulo, ruta, campos, etiquetaItem, embebido = false, encabezado = null }) => {
  const { cerrarSesion, esAdmin } = useContext(Contexto);
  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [editandoId, setEditandoId] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  // Reglas de cada campo (no vacío, mínimo/máximo de caracteres o rango numérico)
  const reglas = (c) => {
    const opcional = c.requerido === false;
    const nombre = c.etiqueta;

    if (c.tipo === "number") {
      return {
        required: opcional ? false : `${nombre} requerido`,
        validate: (v) => {
          if (v === "" || v == null) return opcional || `${nombre} requerido`;
          const n = Number(v);
          if (Number.isNaN(n)) return `${nombre} debe ser un número`;
          if (c.entero && !Number.isInteger(n)) return `${nombre} debe ser un número entero`;
          if (c.minNum != null && n < c.minNum) return `${nombre} debe ser mayor o igual a ${c.minNum}`;
          if (c.maxNum != null && n > c.maxNum) return `${nombre} debe ser menor o igual a ${c.maxNum}`;
          return true;
        },
      };
    }

    return {
      required: opcional ? false : `${nombre} requerido`,
      validate: (v) => {
        const t = String(v ?? "").trim();
        if (t === "") return opcional || `${nombre} no puede estar en blanco`;
        if (c.min && t.length < c.min) return `${nombre} debe tener al menos ${c.min} caracteres`;
        if (c.max && t.length > c.max) return `${nombre} no puede pasar de ${c.max} caracteres`;
        return true;
      },
    };
  };

  const pista = (c) => {
    if (c.tipo === "number") {
      if (c.minNum != null && c.maxNum != null) return `${c.minNum} a ${c.maxNum}`;
      return null;
    }
    if (c.min && c.max) return `${c.min} a ${c.max} caracteres`;
    if (c.max) return `Máximo ${c.max} caracteres`;
    return null;
  };

  // Quita espacios al inicio y al final antes de enviar
  const limpiar = (data) =>
    Object.fromEntries(
      Object.entries(data).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v])
    );

  const vacio = Object.fromEntries(campos.map((c) => [c.nombre, ""]));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: vacio });

  const cargar = async () => {
    setCargando(true);
    try {
      setItems(await api(ruta));
    } catch (error) {
      if (error.status === 401) {
        cerrarSesion();
        return;
      }
      Swal.fire({ icon: "error", title: "Error", text: error.message });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, [ruta]);

  const cancelar = () => {
    setEditandoId(null);
    reset(vacio);
  };

  const onSubmit = async (datos) => {
    const data = limpiar(datos);
    try {
      if (editandoId) {
        await api(`${ruta}/${editandoId}`, { method: "PUT", body: data });
      } else {
        await api(ruta, { method: "POST", body: data });
      }
      Swal.fire({
        icon: "success",
        title: editandoId ? "Actualizado" : "Agregado",
        timer: 1200,
        showConfirmButton: false,
      });
      cancelar();
      cargar();
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: error.message });
    }
  };

  const editar = (item) => {
    setEditandoId(item.id);
    reset(Object.fromEntries(campos.map((c) => [c.nombre, item[c.nombre] ?? ""])));
  };

  const eliminar = async (item) => {
    const { isConfirmed } = await Swal.fire({
      icon: "warning",
      title: `¿Eliminar ${etiquetaItem}?`,
      text: item[campos[0].nombre],
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });
    if (!isConfirmed) return;

    try {
      await api(`${ruta}/${item.id}`, { method: "DELETE" });
      cargar();
    } catch (error) {
      Swal.fire({ icon: "error", title: "Error", text: error.message });
    }
  };

  // Consultar: filtra por cualquier campo
  const visibles = items.filter((item) =>
    campos.some((c) =>
      String(item[c.nombre] ?? "").toLowerCase().includes(busqueda.toLowerCase())
    )
  );

  const contenido = (
    <>
      {!embebido && (
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1>{titulo}</h1>
            {!esAdmin && <small className="text-muted">Modo solo lectura (cliente)</small>}
          </div>
          <NavLink to="/" className="btn btn-primary">
            Home
          </NavLink>
        </div>
      )}

      {encabezado}

      {esAdmin && (
        <form className="row g-2 mb-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          {campos.map((c) => (
            <div className="col-md-4" key={c.nombre}>
              <input
                type={c.tipo || "text"}
                step={c.tipo === "number" ? (c.entero ? 1 : "any") : undefined}
                min={c.tipo === "number" ? c.minNum : undefined}
                max={c.tipo === "number" ? c.maxNum : undefined}
                maxLength={c.tipo === "number" ? undefined : c.max}
                className="form-control"
                placeholder={c.etiqueta}
                {...register(c.nombre, reglas(c))}
              />
              {errors[c.nombre] ? (
                <small className="text-danger">{errors[c.nombre].message}</small>
              ) : (
                pista(c) && <small className="text-muted">{pista(c)}</small>
              )}
            </div>
          ))}
          <div className="col-12">
            <button type="submit" className="btn btn-success me-2">
              {editandoId ? "Guardar cambios" : `Agregar ${etiquetaItem}`}
            </button>
            {editandoId && (
              <button type="button" className="btn btn-secondary" onClick={cancelar}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      )}

      <input
        className="form-control mb-3"
        placeholder={`Buscar ${titulo.toLowerCase()}...`}
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {cargando ? (
        <h5 className="text-center">Cargando...</h5>
      ) : visibles.length === 0 ? (
        <h5 className="text-center">No hay registros</h5>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>#</th>
                {campos.map((c) => (
                  <th key={c.nombre}>{c.etiqueta}</th>
                ))}
                {esAdmin && <th></th>}
              </tr>
            </thead>
            <tbody>
              {visibles.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  {campos.map((c) => (
                    <td key={c.nombre}>{item[c.nombre]}</td>
                  ))}
                  {esAdmin && (
                    <td className="text-end text-nowrap">
                      <button className="btn btn-sm btn-warning me-2" onClick={() => editar(item)}>
                        Editar
                      </button>
                      <button className="btn btn-sm btn-danger" onClick={() => eliminar(item)}>
                        Eliminar
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );

  if (embebido) return contenido;

  return (
    <div className="panel-page">
      <div className="panel-card">{contenido}</div>
    </div>
  );
};

export default CrudPagina;
