import React from 'react';
import './cajaDeCancion.css';

function CajaDeCancion({ titulo, artista, duracion, onTransferir, esTransferido }) {
    return (   
        <div className='caja-completa'>
            <div className="caja-de-cancion">
                    <div className="titulo-cancion">{titulo} </div>
                    <div className="artista-cancion">{artista} </div>
                    <div className="duracion-cancion">{duracion} </div>
            </div>

            <button className='simbolo' onClick={onTransferir}>
                {esTransferido ? '-' : '+'}
            </button>            
        </div>
    );
}

export default CajaDeCancion;