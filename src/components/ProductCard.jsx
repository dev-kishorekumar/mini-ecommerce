export default function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <div className="thumb">{product.category}</div>

      <div>
        <h3 className="product-title">{product.name}</h3>
        <div className="meta">{product.category}</div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="price">₹{product.price}</div>
          <div className={product.stock ? 'instock' : 'out'} style={{ fontSize: 12 }}>
            {product.stock ? `In Stock (${product.stock})` : 'Out of Stock'}
          </div>
        </div>

        <div className="actions">
          <button className="btn btn-primary" disabled={!product.stock} onClick={() => addToCart(product)}>
            Add
          </button>
          <button className="btn btn-ghost">Details</button>
        </div>
      </div>
    </div>
  );
}