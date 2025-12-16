export default function ProductCard({ product, onApprove, onReject }) {
  return (
    <div className="product-card">
      <h4>{product.name}</h4>
      <p>Price: ${product.price}</p>
      <p>Status: {product.isApproved ? "Approved" : "Pending"}</p>
      {onApprove && <button onClick={() => onApprove(product._id)}>Approve</button>}
      {onReject && <button onClick={() => onReject(product._id)}>Reject</button>}
    </div>
  );
}
