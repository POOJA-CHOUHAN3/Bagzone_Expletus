// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function AdminLogin() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const res = await axios.post("/api/admin/login", form);
//       localStorage.setItem("adminToken", res.data.token);
//       alert("Login successful!");
//       navigate("/admin/dashboard");
//     } catch (err) {
//       alert(err.response?.data?.error || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
//       <h2 className="text-xl font-bold mb-4">Admin Login</h2>
//       <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//         <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required />
//         <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" required />
//         <button type="submit" disabled={loading}>
//           {loading ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// }

// src/pages/AdminLogin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../../api/adminApi";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await adminLogin(form.email, form.password);
      localStorage.setItem("adminToken", data.token);
      alert("Login successful!");
      navigate("/admin/dashboard");
    } catch (err) {
      console.error("LOGIN ERROR:", err.response?.data);
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#5c3b20] to-[#3a2414] p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-white/20">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Admin Login
        </h2>

        {/* Error Message */}
        {error && (
          <div className="bg-red-600/80 text-white p-3 rounded mb-4 text-center animate-pulse">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-white font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70
                focus:outline-none focus:ring-2 focus:ring-[#d6a77a] transition duration-300"
            />
          </div>

          <div>
            <label className="text-white font-medium">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70
                focus:outline-none focus:ring-2 focus:ring-[#d6a77a] transition duration-300"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-[#8b5e3c] hover:bg-[#6e462b] text-white font-semibold py-3 rounded-lg
              transition-all duration-300 shadow-md hover:shadow-xl disabled:opacity-50 flex justify-center items-center"
          >
            {loading ? (
              <svg
                className="w-5 h-5 mr-2 text-white animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16 8 8 0 01-8-8z"
                ></path>
              </svg>
            ) : null}
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Forgot password / signup link */}
        <p className="text-center text-white/80 mt-4">
          Don't have an account?{" "}
          <span
            className="text-[#d6a77a] font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/admin/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
