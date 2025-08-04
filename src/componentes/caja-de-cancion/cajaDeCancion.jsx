import './cajaDeCancion.css';

function CajaDeCancion({ titulo, artista, duracion }) {
    return (   
        <div className='caja-completa'>
            <div className="caja-de-cancion">
                <div className="cancion">
                    <div className="titulo-cancion">{titulo} </div>
                    <div className="artista-cancion">{artista} </div>
                </div>
                <div className="duracion-cancion">{duracion} </div>
            </div>

            <div className='simbolo-suma'>
            +
            </div>
        </div>
    );
}

export default CajaDeCancion;