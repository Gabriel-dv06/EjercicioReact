import { useEffect } from "react"

const Proveedores = ({ setProveedores }) => {
  useEffect(() => {
    fetch("http://localhost:3001/proveedores")
      .then(res => res.json())
      .then(data => setProveedores(data))
  }, [setProveedores])

  return null
}

export default Proveedores

