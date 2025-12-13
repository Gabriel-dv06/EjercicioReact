import { useEffect } from "react"
import videojuegos from "../data/videojuegos"

const Videojuegos = ({ setVideojuegos }) => {
  useEffect(() => {
    setVideojuegos(videojuegos)
  }, [setVideojuegos])

  return null
}

export default Videojuegos
