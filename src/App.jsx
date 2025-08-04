import React from 'react';
import BarraSuperior from './componentes/barra-superior/barra-superior';
import CajaDeCancion from './componentes/caja-de-cancion/cajaDeCancion';
import datosMusica from '../src/datos.jsx';


import './App.css';

function App() {  
  return (
    <>
      <BarraSuperior />
      <div>
        {datosMusica.map((cancion, index) => (
          <CajaDeCancion 
            key={index}
            titulo={cancion.titulo}
            artista={cancion.artista}
            duracion={cancion.duracion}
          />
        ))}
      </div>  
      

    </>
  );
}

export default App;



/*      <div>
        {datosMusica.map((cancion, index) => (
          <CajaDeCancion 
            key={index}
            titulo={cancion.titulo}
            artista={cancion.artista}
            duracion={cancion.duracion}
          />
        ))}
      </div>*/