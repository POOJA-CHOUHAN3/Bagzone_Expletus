import React, { useEffect, useState } from "react";
import SellerSidebar from "../components/SellerSidebar";
import axios from "axios";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/products/seller", {
      withCredentials: true,
    });
    setProducts(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="seller-container">
      <SellerSidebar />

      <div className="seller-content">
        <h2>Your Products</h2>

        <table className="product-table">
          <thead>
            <tr>
              <th>Name</th><th>Category</th><th>Price</th><th>Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price}</td>
                <td>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default ManageProducts;
