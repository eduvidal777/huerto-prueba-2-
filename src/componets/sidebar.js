import React, { useState } from "react";

function Sidebar() {
  const [paginaActual, setPaginaActual] = useState("inicio");
  const [mensaje, setMensaje] = useState("");

  // Cambia la página y muestra mensaje en pantalla (sin alert)
  function irAPagina(pagina) {
    setPaginaActual(pagina);
    setMensaje(`🌱 Cargando sección: ${pagina}...`);

  }

  return (
    <aside className="sidebar">
      <h2>🌿 Huerto Online</h2>

      <nav>
        <ul>
          <li
            className={paginaActual === "inicio" ? "activo" : ""}
            onClick={() => irAPagina("inicio")}
          >
            Inicio
          </li>
          <li
            className={paginaActual === "stock" ? "activo" : ""}
            onClick={() => irAPagina("stock")}
          >
            Stock y Precios
          </li>
          <li
            className={paginaActual === "info" ? "activo" : ""}
            onClick={() => irAPagina("info")}
          >
            Información y Cuidados
          </li>
          <li
            className={paginaActual === "usuario" ? "activo" : ""}
            onClick={() => irAPagina("usuario")}
          >
            Usuario
          </li>
          <li
            className={paginaActual === "carrito" ? "activo" : ""}
            onClick={() => irAPagina("carrito")}
          >
            Carrito
          </li>
        </ul>
      </nav>

      {mensaje && <p className="mensaje-carga">{mensaje}</p>}

    </aside>
  );
}

export default Sidebar;
