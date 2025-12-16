import { useEffect, useState } from "react";
import { getAdminProducts } from "../../../api/adminApi";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await getAdminProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading products...</div>;

  return (
    <div>
      <h2>All Products</h2>
      <ul>
        {products.map((prod) => (
          <li key={prod._id}>
            {prod.name} - ${prod.price} - {prod.isApproved ? "Approved" : "Pending"}
          </li>
        ))}
      </ul>
    </div>
  );
}
