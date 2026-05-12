import styles from "./Header.module.css";
import logo from "../../../../public/images/logoCyberFull.jpeg";
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className={styles.contenedorHeader}>
      <img src={logo} alt="Logo de Cyberfull" className={styles.logo} />
      <div styles={{display: 'flex', flexDirection: 'column', flexGrow: 1}}>
        <h1 className={styles.titulo}> CyberFull</h1>
        <h2 className={styles.subtitulo}>Soluciones en Tecnología</h2>
        <br></br>
      </div>

      <nav className={styles.menu}>
        <ul className={styles["lista-grid"]}>
          <li>
            <Link to="/">Inicio</Link>
          </li>
         <li>
            <Link to="/productos">Productos</Link>
          </li>
          <li>
            <Link to="alta"> Alta Producto</Link>
          </li>
           {/*<li>
            <a href="#">Contacto</a>
          </li>
          <li>
            <a href="#">Carrito</a>
          </li>*/}
        </ul>
      </nav>
    </div>
  );
}

export default Header;
