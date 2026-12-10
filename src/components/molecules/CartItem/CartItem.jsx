import { Button } from '../../atoms/Button/Button';

export function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <div className="carrito-item caluga">
      <img className="caluga-img" src={item.img} alt={item.nombre} />
      <h2>{item.nombre}</h2>
      <p>Precio unitario: ${item.precio.toLocaleString()}</p>
      
      <div className="cantidad-controles">
        <button onClick={() => onUpdateQuantity(item.id, item.cantidad - 1)}>-</button>
        <span>{item.cantidad}</span>
        <button onClick={() => onUpdateQuantity(item.id, item.cantidad + 1)}>+</button>
      </div>

      <p>Subtotal: ${item.subtotal.toLocaleString()}</p>

      <Button variant="danger" onClick={() => onRemove(item.id)}>
        Eliminar
      </Button>
    </div>
  );
}