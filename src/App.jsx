import { Layout } from './componentes/layout';
import './App.css'
import Header from './componentes/Layout/Header/Header';
import Footer from './componentes/Layout/Footer/Footer';
import Productos from './componentes/Productos/Productos';
import TarjetaProducto from './componentes/Layout/TarjetaProducto/TarjetaProducto';
import FormularioContainer from './componentes/FormularioProducto/FormularioContainer';
import {Routes, Route} from 'react-router-dom'


function App() {
  
  return (
    
      <Routes>
        <Route element= {<Layout />}>
        <Route path='/' element={
          <div>
          <h1>Bienvenidos a Cyber Full</h1>
          <h2 style={{textAlign: 'center'}}>Aqui encontraras variedad de equipos de Tednologia</h2>
          </div>
          }  />
        <Route path='/productos' element={<Productos Mensaje={"Algunos de nuestros productos"} />}/>
        <Route path='/alta' element={<FormularioContainer/>} />


        </Route>


      </Routes>
  
  );
}

export default App
