import React, { useState, useEffect } from "react";
import styles from"./Productos.module.css";
import TarjetaProducto from "../Layout/TarjetaProducto/TarjetaProducto";
function Productos({ Mensaje }) {
  const [productos, setProductos] = useState([]); 
  const [error, setError] = useState(null); //
  const [cargando, setCargando] = useState(true);
//efecto useEffect para cargar los productos desde un archivo JSON al montar el componente
  useEffect(() => {
    
    fetch("data/productos.json")
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("No se pudo cargar la informacion de los productos");
        }
        return respuesta.json();
      })
      .then((datos) => {
        setProductos(datos);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []); // 👈 se ejecuta solo una vez al montar el componente

  //renderice condicionalmente según el estado de carga, error o datos
  if (cargando) {
    return <p>Cargando productos, por favor espere...</p>;
  }
  if (error) {
    return <p>Error: {error}</p>;
  }

  //cuando se renderiza el componente, se muestra el mensaje y la lista de productos
  return (
    <div className={styles.contenedorProductos} >
      <h1>{Mensaje}</h1>
      <div className={styles.grilla}>
        {productos.map((item) => (
          <TarjetaProducto key={item.id} producto={item} />
        
        ))}
      </div>
    </div>
  );
}
export default Productos;
