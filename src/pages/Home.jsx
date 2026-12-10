import { HeroBanner } from '../components/organisms/HeroBanner/HeroBanner';
import { ProductGrid } from '../components/organisms/ProductGrid/ProductGrid';
import { productos } from '../data/productosData';
import { useCart } from '../context/CartContext';

export function Home() {
  const { agregarAlCarrito } = useCart();

  return (
    <div className="home-page">
      <HeroBanner />
      <audio controls autoPlay>
          <source src="/Musica/Look Outside OST - Welcome to Eugene's.mp3" type="audio/mpeg" />
          Tu navegador no soporta el elemento de audio.
        </audio>
      <section className="featured-products">
        <h3>Productos Destacados</h3>
        <ProductGrid productos={productos} onAddToCart={(p) => agregarAlCarrito(p.id)} />
      </section>
    </div>
  );
}