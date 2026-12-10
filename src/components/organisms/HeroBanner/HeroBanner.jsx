import { Link } from 'react-router-dom';

export function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-text-block">
        <h2>MICHI PANADERÍA</h2>
        <p>
          Elaboramos el pan más fresco, suave y crujiente de la ciudad todos los días. 
          Disfruta de nuestras especialidades artesanales, pasteles temáticos y repostería 
          recién horneada con el toque especial de la casa.
        </p>
        <Link to="/productos" className="btn-hero">↓ ver productos</Link>
      </div>
      <div className="hero-image-block">
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStUA_UZ1BZN7myLAV-42KHBJWCLETsijCIpEDH7JSBUQ&s" 
          alt="Imagen Principal Michi Panadería" 
        />
      </div>
    </section>
  );
}