export default function Cart({ cart, removeFromCart, updateQty }) {
  if (cart.length === 0) return <p>Cart is empty</p>;

  const totalItems = cart.reduce((a, b) => a + b.qty, 0);
  const totalPrice = cart.reduce((a, b) => a + b.qty * b.price, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.map(item => (
        <div key={item.id} className="cart-row">
          <span>{item.name}</span>

          <input type="number" min="1" max={item.stock}
            value={item.qty} onChange={e => updateQty(item.id, Number(e.target.value))} />

          <span>₹{item.price}</span>
          <button onClick={() => removeFromCart(item.id)}>X</button>
        </div>
      ))}

      <p>Total Items: {totalItems}</p>
      <p>Total Price: ₹{totalPrice}</p>
    </div>
  );
}