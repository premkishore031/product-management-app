export const PurchaseProduct = ({ products, onPurchase }) => {
  return (
    <div>
      <h3>Purchase Product</h3>

      <ul className="product-list">
        {products.map((p, i) => (
          <li className="product-item" key={i}>
            <span>
              {p.name} | Qty: {p.quantity} | ₹{p.price}
            </span>

            <button
              className="buy-btn"
              onClick={() => onPurchase(i)}
              disabled={p.quantity === 0}
            >
              Buy
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
