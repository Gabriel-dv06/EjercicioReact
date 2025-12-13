import { useState } from "react"

const Ventas = ({ clientes, proveedores, videojuegos }) => {
  const [ventas, setVentas] = useState([])
  const [clienteSeleccionado, setClienteSeleccionado] = useState("")
  const [proveedorSeleccionado, setProveedorSeleccionado] = useState("")
  const [videojuegoSeleccionado, setVideojuegoSeleccionado] = useState("")

  const handleVenta = (e) => {
    e.preventDefault()
    if (clienteSeleccionado && proveedorSeleccionado && videojuegoSeleccionado) {
      const nuevaVenta = {
        cliente: clienteSeleccionado,
        proveedor: proveedorSeleccionado,
        videojuego: videojuegoSeleccionado
      }
      setVentas([...ventas, nuevaVenta])
      setClienteSeleccionado("")
      setProveedorSeleccionado("")
      setVideojuegoSeleccionado("")
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Gestión de Ventas</h2>
      
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Registrar Nueva Venta</h5>
          <form onSubmit={handleVenta}>
            <div className="mb-3">
              <label className="form-label">Cliente</label>
              <select 
                className="form-select" 
                value={clienteSeleccionado}
                onChange={(e) => setClienteSeleccionado(e.target.value)}
                required
              >
                <option value="">Seleccione un cliente</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.nombre}>
                    {cliente.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Proveedor</label>
              <select 
                className="form-select"
                value={proveedorSeleccionado}
                onChange={(e) => setProveedorSeleccionado(e.target.value)}
                required
              >
                <option value="">Seleccione un proveedor</option>
                {proveedores.map((proveedor) => (
                  <option key={proveedor.id} value={proveedor.nombre}>
                    {proveedor.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Videojuego</label>
              <select 
                className="form-select"
                value={videojuegoSeleccionado}
                onChange={(e) => setVideojuegoSeleccionado(e.target.value)}
                required
              >
                <option value="">Seleccione un videojuego</option>
                {videojuegos.map((videojuego) => (
                  <option key={videojuego.id} value={videojuego.nombre}>
                    {videojuego.nombre}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              Registrar Venta
            </button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Productos Vendidos</h5>
          {ventas.length === 0 ? (
            <p className="text-muted">No hay ventas registradas</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Cliente</th>
                    <th>Proveedor</th>
                    <th>Producto</th>
                  </tr>
                </thead>
                <tbody>
                  {ventas.map((venta, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{venta.cliente}</td>
                      <td>{venta.proveedor}</td>
                      <td>{venta.videojuego}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Ventas
