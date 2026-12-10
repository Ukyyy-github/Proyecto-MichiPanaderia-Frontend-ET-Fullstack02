import { CartItem } from '../../molecules/CartItem/CartItem';
import { Button } from '../../atoms/Button/Button';

export function CartList({ items, total, onRemove, onUpdateQuantity, onClear }) {
  if (items.length === 0) {
    return <p className="carrito-vacio">Tu carrito de MichiPanadería está vacío 🐾</p>;
  }

  return (
    <div className="cart-list-container">
      <div className="cart-items">
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onRemove={onRemove}
            onUpdateQuantity={onUpdateQuantity}
          />
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: ${total.toLocaleString()}</h3>
        <Button variant="secondary" onClick={onClear}>
          Vaciar Carrito
        </Button>
      </div>
    </div>
  );
}