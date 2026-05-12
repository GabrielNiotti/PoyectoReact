import { useState } from 'react';
import styles from './TarjetaProducto.module.css';

function TarjetaProducto({ producto }) {
  const [favorito, setFavorito] = useState(false);

  const toggleFavorito = () => {
    setFavorito(!favorito);
  };

  return (
     <div className={styles.tarjeta}>
      <h2>{producto?.nombre}</h2>
      <img src={producto?.imagen} alt={producto?.nombre} width="150" />
      <p>Precio: ${producto?.precio}</p>

      <div className="d-flex justify-content-between align-items-center">
        <button className="btn btn-primary">Añadir productos</button>
        <span 
          className={styles.estrella} 
          onClick={toggleFavorito}
          style={{ cursor: "pointer" }}
        >
          {favorito ? "⭐" : "☆"}
        </span>
      </div>
    </div>
  );
}

export default TarjetaProducto;