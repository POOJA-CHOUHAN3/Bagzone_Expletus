import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { Mail, Lock } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/auth/login", {
        email,
        password,
      });

      const data = response.data || {};

      const success =
        data.success === true ||
        data.ok === true ||
        (response.status === 200 && (data.token || data.user || data.message));

      if (success) {
        // Save token in cookies
        if (data.token) {
          Cookies.set("token", data.token, {
            expires: 7,
            secure: true,
            sameSite: "strict",
          });
        }

        if (data.user) {
          Cookies.set("user", JSON.stringify(data.user), {
            expires: 7,
            secure: true,
            sameSite: "strict",
          });
        }

        alert(data.message || "Login successful!");
        navigate("/");
        return;
      }

      setError(data.message || "Invalid email or password");
      alert(data.message || "Invalid email or password");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Login failed. Check server or network.";
      setError(msg);
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F2E9DA] via-[#E0C9A6] to-[#CBB89D] p-4">
      
      <div className="w-full max-w-md bg-white/20 backdrop-blur-2xl shadow-xl rounded-3xl p-10 border border-white/40 animate-fadeIn">
        
        <h2 className="text-4xl font-extrabold text-center text-[#6F4E37] drop-shadow-sm">
          Welcome Back 👋✨
        </h2>

        <p className="text-center text-sm text-[#7F5539] mt-2 mb-8">
          Login to continue your BagZon journey
        </p>

        <form className="space-y-5" onSubmit={handleLogin}>

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-[#9C6644]" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 p-3 rounded-xl bg-white/60 border border-[#d5c2ac] focus:outline-none focus:ring-2 focus:ring-[#9C6644] placeholder-[#b08a6d] transition"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-[#9C6644]" size={20} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 p-3 rounded-xl bg-white/60 border border-[#d5c2ac] focus:outline-none focus:ring-2 focus:ring-[#9C6644] placeholder-[#b08a6d] transition"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl text-white font-semibold text-lg shadow-md transition-all ${
              loading
                ? "bg-[#7F5539]"
                : "bg-gradient-to-r from-[#B08968] to-[#7F5539] hover:scale-[1.03] hover:shadow-lg"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {error && (
          <p className="mt-4 text-center text-sm text-red-600 font-medium">
            {error}
          </p>
        )}

        <p className="text-center text-sm text-[#6F4E37] mt-6">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-[#7F5539] font-semibold cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { Mail, Lock } from "lucide-react";

// const Login = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await axios.post("http://localhost:5000/auth/login", {
//         email,
//         password,
//       });

//       const data = response.data || {};

//       const success =
//         data.success === true ||
//         data.ok === true ||
//         (response.status === 200 && (data.token || data.user || data.message));

//       if (success) {
//         if (data.token) {
//           localStorage.setItem("token", data.token);
//         }
//         if (data.user) {
//           localStorage.setItem("user", JSON.stringify(data.user));
//         }

//         alert(data.message || "Login successful!");
//         navigate("/");
//         return;
//       }

//       setError(data.message || "Invalid email or password");
//       alert(data.message || "Invalid email or password");
//     } catch (err) {
//       const msg =
//         err.response?.data?.message ||
//         err.response?.data?.error ||
//         err.message ||
//         "Login failed. Check server or network.";
//       setError(msg);
//       alert(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FFE9D6] via-[#F7D3B9] to-[#FFD1A1] p-4">
//       {/* Glassmorphism Card */}
//       <div className="w-full max-w-md bg-white/30 backdrop-blur-xl shadow-2xl rounded-3xl p-10 border border-white/40">
//         <h2 className="text-4xl font-extrabold text-center text-[#5A3E2B] drop-shadow-sm">
//           Welcome Back 👋
//         </h2>
//         <p className="text-center text-sm text-[#6E4A34] mt-2 mb-8">
//           Login to continue your BagZon experience
//         </p>

//         <form className="space-y-5" onSubmit={handleLogin}>
//           {/* Email */}
//           <div className="relative">
//             <Mail className="absolute left-3 top-3 text-[#8d6e63]" size={20} />
//             <input
//               type="email"
//               placeholder="Email Address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full pl-10 p-3 rounded-xl bg-white/70 border border-[#d7ccc8] focus:outline-none focus:ring-2 focus:ring-[#6d4c41] placeholder-[#a1887f] transition"
//               required
//             />
//           </div>

//           {/* Password */}
//           <div className="relative">
//             <Lock className="absolute left-3 top-3 text-[#8d6e63]" size={20} />
//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full pl-10 p-3 rounded-xl bg-white/70 border border-[#d7ccc8] focus:outline-none focus:ring-2 focus:ring-[#6d4c41] placeholder-[#a1887f] transition"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-3 rounded-xl text-white font-semibold text-lg shadow-lg transition-all ${
//               loading
//                 ? "bg-[#795548]"
//                 : "bg-gradient-to-r from-[#8d6e63] to-[#6d4c41] hover:shadow-xl hover:scale-[1.02]"
//             }`}
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         {error && (
//           <p className="mt-4 text-center text-sm text-red-600 font-medium">
//             {error}
//           </p>
//         )}

//         <p className="text-center text-sm text-[#5d4037] mt-6">
//           Don’t have an account?{" "}
//           <span
//             onClick={() => navigate("/signup")}
//             className="text-[#4B2E23] font-semibold cursor-pointer hover:underline"
//           >
//             Sign up
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;








// // Login.jsx
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await axios.post("http://localhost:5000/auth/login", {
//         email,
//         password,
//       });

//       // DEBUG: inspect the shape of server response in console (remove in prod)
//       console.log("LOGIN RESPONSE:", response);

//       // Common backend shapes:
//       // 1) { success: true, message: "...", user: {...}, token: "..." }
//       // 2) { ok: true, token: "..." }
//       // 3) status 200 + { user: {...} }
//       const data = response.data || {};

//       // Determine success robustly
//       const success =
//         data.success === true ||
//         data.ok === true ||
//         response.status === 200 && (data.token || data.user || data.message);

//       if (success) {
//         // Save token if provided (good for authenticated routes)
//         if (data.token) {
//           localStorage.setItem("token", data.token);
//         }

//         // Optionally save user info
//         if (data.user) {
//           localStorage.setItem("user", JSON.stringify(data.user));
//         }

//         alert(data.message || "Login successful!");
//         navigate("/"); // go to home page
//         return;
//       }

//       // if not success, show server message if any
//       setError(data.message || "Invalid email or password");
//       alert(data.message || "Invalid email or password");
//     } catch (err) {
//       console.error("Login error:", err);
//       // Try to show a helpful message
//       const msg =
//         err.response?.data?.message ||
//         err.response?.data?.error ||
//         err.message ||
//         "Login failed. Check server or network.";
//       setError(msg);
//       alert(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#f5e9dc] px-4">
//       <div className="w-full max-w-md bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl p-8 border border-[#e6d3c3]">
//         <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-2">
//           Welcome Back
//         </h2>
//         <p className="text-center text-sm text-[#8d6e63] mb-6">
//           Login to continue your BagZon experience
//         </p>

//         <form className="space-y-4" onSubmit={handleLogin}>
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
//             required
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
//             required
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full ${
//               loading ? "bg-[#683c26]" : "bg-[#8d6e63] hover:bg-[#6d4c41]"
//             } text-white py-3 rounded-lg font-medium transition duration-200 shadow-sm`}
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         {error && (
//           <p className="mt-3 text-center text-sm text-red-600">{error}</p>
//         )}

//         <p className="text-center text-sm text-[#5d4037] mt-6">
//           Don’t have an account?{" "}
//           <span
//             onClick={() => navigate("/signup")}
//             className="text-[#3e1e13] font-semibold cursor-pointer hover:underline"
//           >
//             Sign up
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


