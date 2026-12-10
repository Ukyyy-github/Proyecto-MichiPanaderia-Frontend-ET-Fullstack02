import { ProductCard } from '../../molecules/ProductCard/ProductCard';

export function ProductGrid({ productos, onAddToCart }) {
  return (
    <section className="productos-grid">
      {productos.map((producto) => (
        <ProductCard 
          key={producto.id} 
          producto={producto} 
          onAddToCart={onAddToCart} 
        />
      ))}
    </section>
  );
}