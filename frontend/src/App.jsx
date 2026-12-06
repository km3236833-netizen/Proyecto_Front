import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Libros from "./pages/Libros";
import Gatos from "./pages/Gatos";
import Dramas from "./pages/Dramas";
import Panel from "./pages/Panel";
import Error from "./pages/Error";
import Usuario from "./pages/Usuario";
import RutasPrivadas from "./routes/RutasPrivadas";
import RutasPublicas from "./routes/RutasPublicas";

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Home es pública: muestra botones distintos según haya sesión o no */}
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<RutasPublicas><Login /></RutasPublicas>} />
        <Route path="/registro" element={<RutasPublicas><Registro /></RutasPublicas>} />

        <Route path="/libros" element={<RutasPrivadas><Libros /></RutasPrivadas>} />
        <Route path="/panel" element={<RutasPrivadas><Panel /></RutasPrivadas>} />
        <Route path="/gatos" element={<RutasPrivadas><Gatos /></RutasPrivadas>} />
        <Route path="/dramas" element={<RutasPrivadas><Dramas /></RutasPrivadas>} />
        <Route path="/usuario/:nombre" element={<RutasPrivadas><Usuario /></RutasPrivadas>} />

        <Route path="*" element={<Error />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
