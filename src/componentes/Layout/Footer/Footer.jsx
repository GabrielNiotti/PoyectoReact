import Directorio from "../../../../../ProyectoFinal/src/componentes/Equipo/Directorio";
import styles from "./Footer.module.css";

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles['contenedor-footer']}>
                <h5 className="mb-3"> Nuestro equipo</h5>
                <div className={`${styles.equipoGrid} d-flex flex-row flex-wrap`}>
                <Directorio />
                </div>
                <hr/>

                <p className="text-center">© 2026 CyberFull Derechos Reservados</p>

            </div>
        </footer>
    );
    
}

export default Footer;