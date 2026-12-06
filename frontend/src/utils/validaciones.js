// Misma regla que el backend (App\Rules\ContrasenaSegura)
export const validarPassword = (v = "") => {
  if (v.length < 8) return "Debe tener al menos 8 caracteres";
  if (!/\p{Lu}/u.test(v)) return "Debe incluir al menos una mayúscula";
  if (!/\p{Ll}/u.test(v)) return "Debe incluir al menos una minúscula";
  if (!/\d/.test(v)) return "Debe incluir al menos un número";
  if (!/[^\p{L}\p{N}\s]/u.test(v)) return "Debe incluir al menos un símbolo (! @ # $ %)";
  if (/\s/.test(v)) return "No debe contener espacios";
  return true;
};

export const patronEmail = {
  value: /^\S+@\S+\.\S+$/,
  message: "Correo no válido",
};

// Texto obligatorio: no vacío, ni solo espacios, con mínimo y máximo de caracteres
export const textoValido = (etiqueta, min = 2, max = 100) => (v = "") => {
  const t = String(v).trim();
  if (t === "") return `${etiqueta} no puede estar en blanco`;
  if (t.length < min) return `${etiqueta} debe tener al menos ${min} caracteres`;
  if (t.length > max) return `${etiqueta} no puede pasar de ${max} caracteres`;
  return true;
};
