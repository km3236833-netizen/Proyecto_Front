const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

// Lee el token guardado al iniciar sesión
const getToken = () => {
  try {
    return JSON.parse(localStorage.getItem("usuario"))?.token || null;
  } catch {
    return null;
  }
};

// Función base: agrega headers, token y maneja errores
export const api = async (ruta, { method = "GET", body } = {}) => {
  const token = getToken();

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const datos = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    // Laravel manda los errores de validación en datos.errors
    const primerError = datos.errors
      ? Object.values(datos.errors).flat()[0]
      : null;
    const error = new Error(primerError || datos.message || "Error en el servidor");
    error.status = respuesta.status;
    throw error;
  }

  return datos;
};
