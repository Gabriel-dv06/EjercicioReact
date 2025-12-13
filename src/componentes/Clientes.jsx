import { useEffect } from "react"

const Clientes = ({ setClientes }) => {
  useEffect(() => {
    fetch("http://localhost:3001/clientes")
      .then(res => res.json())
      .then(data => setClientes(data))
  }, [setClientes])

  return null
}

export default Clientes
