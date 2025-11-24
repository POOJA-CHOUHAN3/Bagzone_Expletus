import React, { useState, useEffect } from 'react';

const AdminDashboard = () => {
  const KEY = 'admin_products';

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', image: '' });
  const [editIndex, setEditIndex] = useState(null);

  // ⭐ Customer State
  const [customers, setCustomers] = useState([]);

  // Load products from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(KEY)) || [];
    setProducts(stored);
  }, []);

  // Load customers from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/customers")
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(err => console.log("Error:", err));
  }, []);

  const saveProducts = (newList) => {
    localStorage.setItem(KEY, JSON.stringify(newList));
    setProducts(newList);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, price, image } = form;

    if (!name || !price || !image) {
      alert('All fields are required.');
      return;
    }

    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = { ...form };
      saveProducts(updated);
      setEditIndex(null);
    } else {
      saveProducts([...products, { ...form }]);
    }

    setForm({ name: '', price: '', image: '' });
  };

  const handleEdit = (index) => {
    setForm(products[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const updated = products.filter((_, i) => i !== index);
      saveProducts(updated);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5e9dc] py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl p-8 border border-[#e6d3c3]">
        
        {/* HEADER */}
        <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-8">
          🛍️ BagZon Admin Dashboard
        </h2>

        {/* PRODUCT FORM */}
        <form
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            className="p-3 border border-[#d7ccc8] rounded-lg focus:ring-2 focus:ring-[#8d6e63]"
          />
          <input
            type="text"
            name="price"
            placeholder="Price (₹499)"
            value={form.price}
            onChange={handleChange}
            className="p-3 border border-[#d7ccc8] rounded-lg focus:ring-2 focus:ring-[#8d6e63]"
          />
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
            className="p-3 border border-[#d7ccc8] rounded-lg focus:ring-2 focus:ring-[#8d6e63]"
          />

          <button
            type="submit"
            className="col-span-1 md:col-span-3 bg-[#8d6e63] text-white py-3 rounded-lg font-medium hover:bg-[#6d4c41] transition"
          >
            {editIndex !== null ? '✏️ Update Product' : '➕ Add Product'}
          </button>
        </form>

        {/* PRODUCT TABLE */}
        <h3 className="text-2xl font-semibold mb-4 text-[#5d4037]">📦 Products</h3>
        <div className="overflow-x-auto mb-12">
          <table className="w-full text-left border border-[#e0cfc2] rounded-lg">
            <thead className="bg-[#d7ccc8] text-[#3e2723]">
              <tr>
                <th className="p-3">Image</th>
                <th className="p-3">Name</th>
                <th className="p-3">Price</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-5 text-center text-[#8d6e63]">
                    No products added yet.
                  </td>
                </tr>
              ) : (
                products.map((prod, index) => (
                  <tr key={index} className="border-t hover:bg-[#f7ede6] transition">
                    <td className="p-3">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                    </td>
                    <td className="p-3">{prod.name}</td>
                    <td className="p-3">₹{prod.price}</td>
                    <td className="p-3 space-x-2">
                      <button
                        onClick={() => handleEdit(index)}
                        className="text-xs bg-[#ffb300] text-white px-3 py-1 rounded-lg hover:bg-[#f57c00]"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="text-xs bg-[#d32f2f] text-white px-3 py-1 rounded-lg hover:bg-[#b71c1c]"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* CUSTOMER TABLE */}
        <h3 className="text-2xl font-semibold mb-4 text-[#5d4037]">👤 Customers</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-[#e0cfc2] rounded-lg">
            <thead className="bg-[#d7ccc8] text-[#3e2723]">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Mobile</th>
                <th className="p-3">Address</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-5 text-center text-[#8d6e63]">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c._id} className="border-t hover:bg-[#f7ede6] transition">
                    <td className="p-3">{c.fname} {c.lname}</td>
                    <td className="p-3">{c.email}</td>
                    <td className="p-3">{c.mobile}</td>
                    <td className="p-3">{c.address}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;





// import React, { useState, useEffect } from 'react';

// const AdminDashboard = () => {
//   const KEY = 'admin_products';

//   const [products, setProducts] = useState([]);
//   const [form, setForm] = useState({ name: '', price: '', image: '' });
//   const [editIndex, setEditIndex] = useState(null);

//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem(KEY)) || [];
//     setProducts(stored);
//   }, []);

//   const saveProducts = (newList) => {
//     localStorage.setItem(KEY, JSON.stringify(newList));
//     setProducts(newList);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const { name, price, image } = form;

//     if (!name || !price || !image) {
//       alert('All fields are required.');
//       return;
//     }

//     if (editIndex !== null) {
//       const updated = [...products];
//       updated[editIndex] = { ...form };
//       saveProducts(updated);
//       setEditIndex(null);
//     } else {
//       saveProducts([...products, { ...form }]);
//     }

//     setForm({ name: '', price: '', image: '' });
//   };

//   const handleEdit = (index) => {
//     setForm(products[index]);
//     setEditIndex(index);
//   };

//   const handleDelete = (index) => {
//     if (window.confirm('Are you sure you want to delete this product?')) {
//       const updated = products.filter((_, i) => i !== index);
//       saveProducts(updated);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#f5e9dc] py-10 px-4">
//       <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl p-8 border border-[#e6d3c3]">
//         <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-8">
//           👜 BagZon Admin Dashboard
//         </h2>

//         {/* Form */}
//         <form
//           className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
//           onSubmit={handleSubmit}
//         >
//           <input
//             type="text"
//             name="name"
//             placeholder="Product Name"
//             value={form.name}
//             onChange={handleChange}
//             className="p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
//           />
//           <input
//             type="text"
//             name="price"
//             placeholder="Price (₹499)"
//             value={form.price}
//             onChange={handleChange}
//             className="p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
//           />
//           <input
//             type="text"
//             name="image"
//             placeholder="Image URL"
//             value={form.image}
//             onChange={handleChange}
//             className="p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
//           />
//           <button
//             type="submit"
//             className="col-span-1 md:col-span-3 bg-[#8d6e63] text-white py-3 rounded-lg font-medium hover:bg-[#6d4c41] transition duration-200"
//           >
//             {editIndex !== null ? '✏️ Update Product' : '➕ Add Product'}
//           </button>
//         </form>

//         {/* Product Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border border-[#e0cfc2] rounded-lg overflow-hidden">
//             <thead className="bg-[#d7ccc8] text-[#3e2723]">
//               <tr>
//                 <th className="p-3">Image</th>
//                 <th className="p-3">Name</th>
//                 <th className="p-3">Price</th>
//                 <th className="p-3">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {products.length === 0 ? (
//                 <tr>
//                   <td colSpan="4" className="p-5 text-center text-[#8d6e63]">
//                     No products added yet.
//                   </td>
//                 </tr>
//               ) : (
//                 products.map((prod, index) => (
//                   <tr
//                     key={index}
//                     className="border-t border-[#e6d3c3] hover:bg-[#f7ede6] transition"
//                   >
//                     <td className="p-3">
//                       <img
//                         src={prod.image}
//                         alt={prod.name}
//                         className="w-16 h-16 object-cover rounded-md border border-[#d7ccc8]"
//                       />
//                     </td>
//                     <td className="p-3 text-[#5d4037]">{prod.name}</td>
//                     <td className="p-3 text-[#5d4037]">{prod.price}</td>
//                     <td className="p-3 space-x-2">
//                       <button
//                         onClick={() => handleEdit(index)}
//                         className="text-xs bg-[#ffb300] text-white px-3 py-1 rounded-lg hover:bg-[#f57c00] transition"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(index)}
//                         className="text-xs bg-[#d32f2f] text-white px-3 py-1 rounded-lg hover:bg-[#b71c1c] transition"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;
