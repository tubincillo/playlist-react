import React, { useState } from 'react';
import BarraSuperior from './componentes/barra-superior/barra-superior';
import CajaDeCancion from './componentes/caja-de-cancion/cajaDeCancion';
import datosMusica from '../src/datos.jsx';


import './App.css';

function App() {  
  const [cancionesIzquierda, setCancionesIzquierda] = useState(datosMusica);
  const [cancionesDerecha, setCancionesDerecha] = useState([]);

  const transferirCancion = (index) => {
    const cancionTransferida = cancionesIzquierda[index];
    setCancionesDerecha([...cancionesDerecha, cancionTransferida]);
  };

  const devolverCancion = (index) => {
    setCancionesDerecha(cancionesDerecha.filter((_, i) => i !== index));
  };

  return (
    <>
      <BarraSuperior />

      <div className='contenedor-principal'>
        <div className='contenedor-izquierda'>
          {cancionesIzquierda.map((cancion, index) => (
            <CajaDeCancion 
              key={index}
              titulo={cancion.titulo}
              artista={cancion.artista}
              duracion={cancion.duracion}
              onTransferir={() => transferirCancion(index)}
              esTransferido={false}
            />
          ))}
        </div>  

        <div className='contenedor-derecha'>
          {cancionesDerecha.map((cancion, index) => (
            <CajaDeCancion 
              key={index}
              titulo={cancion.titulo}
              artista={cancion.artista}
              duracion={cancion.duracion}
              onTransferir={() => devolverCancion(index)}
              esTransferido={true}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;