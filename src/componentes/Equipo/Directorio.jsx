import { useState, useEffect } from "react";
import TarjetaContacto from "./TarjetaContacto";

function Directorio() {
  const [contactos, setContactos] = useState([]);
  const [cargando, setCargango] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("data/nosotros.json")
        .then((res) => {
            if (!res.ok) throw new Error("Error de carga");
            return res.json();
        })
        .then(data => {
            setContactos(data);
            setCargango(false);
         
        })
        .catch(err =>{
            setError(err.message);
            setCargando(false)
        });

  }, [])

  if (cargando) return <p>Cargando datos...</p>; //es lo primero que se renderiza, despues va al useEffect
  if (error) return <p>Error: {error}</p>

  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: '20px',}}>
        {contactos.map (contacto => (
            <TarjetaContacto key={contacto.id} {...contacto} />

        ))}
    </div>
  )
}

export default Directorio;

