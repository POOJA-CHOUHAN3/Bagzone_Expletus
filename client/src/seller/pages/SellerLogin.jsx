
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useSeller } from "../SellerContext";

// axios.defaults.withCredentials = true;

// export default function SellerLogin() {
//   const navigate = useNavigate();
//   const { setSeller } = useSeller();

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const { data } = await axios.post(
//         "http://localhost:5000/seller/login",
//         form,
//         { withCredentials: true }
//       );

//       if (data.success) {
//         setSeller(data.seller);
//         navigate("/seller/dashboard");
//       } else {
//         alert(data.message || "Login failed");
//       }
//     } catch (err) {
//       alert(err.response?.data?.message || "Server error!");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white w-full max-w-md p-6 rounded-lg shadow-md"
//       >
//         <h2 className="text-2xl font-bold text-center mb-6 text-pink-600">
//           Seller Login
//         </h2>

//         <div className="mb-4">
//           <label>Email</label>
//           <input
//             type="email"
//             className="w-full border rounded p-2"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             required
//           />
//         </div>

//         <div className="mb-4">
//           <label>Password</label>
//           <input
//             type="password"
//             className="w-full border rounded p-2"
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-pink-600 text-white py-2 rounded mt-4"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// }
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSeller } from "../SellerContext";

axios.defaults.withCredentials = true;

export default function SellerLogin() {
  const navigate = useNavigate();
  const { setSeller } = useSeller();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/seller/login",
        form,
        { withCredentials: true }
      );

      if (data.success) {
        setSeller(data.seller);
        navigate("/seller/dashboard");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Server error!");
    }

    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-sm w-full max-w-md p-8 rounded-2xl shadow-xl border border-amber-300/40"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-amber-800 tracking-wide">
          Seller Login
        </h2>

        <div className="mb-5">
          <label className="block mb-1 text-gray-700 font-medium">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 focus:border-amber-600 focus:ring-2 focus:ring-amber-300 transition-all rounded-lg p-3 outline-none"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 text-gray-700 font-medium">Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 focus:border-amber-600 focus:ring-2 focus:ring-amber-300 transition-all rounded-lg p-3 outline-none"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-amber-600 to-yellow-700 hover:from-amber-700 hover:to-yellow-800 text-white py-3 rounded-lg text-lg font-semibold shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
