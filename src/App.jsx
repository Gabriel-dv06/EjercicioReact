import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import { useState } from "react"
import Proveedores from "./componentes/Proveedores"
import Clientes from "./componentes/Clientes"
import Videojuegos from "./componentes/Videojuegos"
import Ventas from "./componentes/Ventas"

function App() {
  const [proveedores, setProveedores] = useState([])
  const [clientes, setClientes] = useState([])
  const [videojuegos, setVideojuegos] = useState([])

  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark p-2">
        <Link className="nav-link text-white" to="/">Ventas</Link>
      </nav>

      <Proveedores setProveedores={setProveedores} />
      <Clientes setClientes={setClientes} />
      <Videojuegos setVideojuegos={setVideojuegos} />

      <Routes>
        <Route path="/" element={
          <Ventas
            clientes={clientes}
            proveedores={proveedores}
            videojuegos={videojuegos}
          />
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
