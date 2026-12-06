// Imágenes de configuración guardadas en este navegador (localStorage)
// tipos: "perfil" | "dramas" | "gatos" | "libros"
const CLAVE = "imagenes_config";

export const leerImagenes = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || {};
  } catch {
    return {};
  }
};

export const guardarImagen = (tipo, dataUrl) => {
  const imgs = leerImagenes();
  imgs[tipo] = dataUrl;
  localStorage.setItem(CLAVE, JSON.stringify(imgs)); // puede lanzar si no hay espacio
};

export const quitarImagen = (tipo) => {
  const imgs = leerImagenes();
  delete imgs[tipo];
  localStorage.setItem(CLAVE, JSON.stringify(imgs));
};

// Reduce la imagen (máx. 700 px) para que ocupe poco espacio
export const redimensionar = (archivo, max = 700) =>
  new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onerror = reject;
    lector.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const escala = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * escala);
        canvas.height = Math.round(img.height * escala);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });
