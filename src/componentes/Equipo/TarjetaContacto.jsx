import Styles from "./TarjetaContacto.module.css";

function TarjetaContacto({ nombre, email, puesto, foto }) {
  return (
    

    
    <div className={Styles.contenedor}>
      <div className={Styles.contacto}>
        <img src={foto} className={Styles.foto} alt={nombre} />

        <div className={Styles.cardBody}>
          <h6>{nombre}</h6>
          <p className="mb-1">{puesto}</p>
          <small>{email}</small>
        </div>
      </div>
    </div>
  );
}
export default TarjetaContacto;