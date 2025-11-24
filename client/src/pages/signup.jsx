import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    mobile: "",
    email: "",
    password: "",
    address: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage("❌ " + data.message);
        return;
      }

      setMessage("✅ Registered Successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setMessage("❌ Backend not responding");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f5e9dc] to-[#e0c9b7] px-4">
      <div
        className="w-full max-w-lg bg-white/60 backdrop-blur-xl shadow-2xl 
        p-10 rounded-3xl border border-white/40"
      >
        <h2 className="text-4xl font-extrabold text-center text-[#6d4c41] drop-shadow-sm">
          Create Your Account
        </h2>
        <p className="text-center text-sm text-[#5d4037] mt-2 mb-6">
          Join BagZon • Shop Premium Bags ✨
        </p>

        <form onSubmit={handleSignup} className="space-y-4">
          {/* Two-column inputs */}
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              name="fname"
              placeholder="First Name"
              value={formData.fname}
              onChange={handleChange}
              className="input-style"
            />

            <input
              type="text"
              name="lname"
              placeholder="Last Name"
              value={formData.lname}
              onChange={handleChange}
              className="input-style"
            />
          </div>

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            className="input-style"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="input-style"
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            className="input-style"
          />

          <textarea
            name="address"
            rows="2"
            placeholder="Full Address"
            value={formData.address}
            onChange={handleChange}
            className="input-style resize-none"
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 text-white text-lg font-semibold 
            bg-gradient-to-r from-[#753821] to-[#6d4c41] rounded-xl
            hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            Create Account
          </button>

          {/* Message */}
          {message && (
            <p className="text-center mt-3 font-medium text-[#4e342e]">
              {message}
            </p>
          )}
        </form>

        <p className="text-center text-sm text-[#4e342e] mt-5">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#6d4c41] font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>

      {/* Tailwind custom input style */}
      <style>{`
        .input-style {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: 1px solid #d7ccc8;
          background: #ffffffaa;
          backdrop-filter: blur(4px);
          outline: none;
          transition: all 0.2s ease;
        }
        .input-style:focus {
          border-color: #8d6e63;
          box-shadow: 0 0 5px #8d6e6370;
        }
      `}</style>
    </div>
  );
};

export default Signup;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Signup = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     fname: "",
//     lname: "",
//     mobile: "",
//     email: "",
//     password: "",
//     address: "",
//   });

//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSignup = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost:5000/customers", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setMessage("❌ " + data.message);
//         return;
//       }

//       setMessage("✅ Registered Successfully!");
//       setTimeout(() => navigate("/login"), 1500);

//     } catch (error) {
//       setMessage("❌ Backend not responding");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#f5e9dc] px-4">
//       <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
//         <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>

//         <form className="space-y-3" onSubmit={handleSignup}>
//           <input type="text" name="fname" placeholder="First Name" value={formData.fname} onChange={handleChange} className="input" />
//           <input type="text" name="lname" placeholder="Last Name" value={formData.lname} onChange={handleChange} className="input" />
//           <input type="text" name="mobile" placeholder="Mobile (10 digits)" value={formData.mobile} onChange={handleChange} className="input" />
//           <input type="email" name="email" placeholder="Email (Gmail only)" value={formData.email} onChange={handleChange} className="input" />
//           <input type="password" name="password" placeholder="Password (min 8 chars)" value={formData.password} onChange={handleChange} className="input" />
//           <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} className="input" />

//           <button type="submit" className="w-full bg-[#8d6e63] text-white py-3 rounded-lg">
//             Sign Up
//           </button>

//           {message && <p className="text-center mt-3">{message}</p>}
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Signup;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Signup = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//   });
//   const [message, setMessage] = useState('');

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSignup = (e) => {
//     e.preventDefault();

//     const { name, email, password } = formData;

//     if (!name || !email || !password) {
//       setMessage('⚠️ All fields are required');
//       return;
//     }

//     const users = JSON.parse(localStorage.getItem('users')) || [];
//     const userExists = users.find((user) => user.email === email);

//     if (userExists) {
//       setMessage('User already exists. Please login.');
//       return;
//     }

//     users.push({ name, email, password });
//     localStorage.setItem('users', JSON.stringify(users));
//     setMessage('✅ Signup successful! You can now login.');

//     setFormData({ name: '', email: '', password: '' });

//     setTimeout(() => navigate('/login'), 1500);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#f5e9dc] px-4">
//       <div className="w-full max-w-md bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl p-8 border border-[#e6d3c3]">
//         <h2 className="text-3xl font-bold text-center text-[#6d4c41] mb-6">
//           Create Account
//         </h2>
//         <p className="text-center text-sm text-[#8d6e63] mb-6">
//           Join the BagZon family and explore our latest collections ✨
//         </p>

//         <form className="space-y-4" onSubmit={handleSignup}>
//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             className="w-full p-3 border border-[#d7ccc8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8d6e63] placeholder-[#a1887f]"
//           />

//           <button
//             type="submit"
//             className="w-full bg-[#8d6e63] text-white py-3 rounded-lg font-medium hover:bg-[#6d4c41] transition duration-200 shadow-sm"
//           >
//             Sign Up
//           </button>

//           {message && (
//             <p className="text-center text-sm mt-3 text-[#5d4037] font-medium">
//               {message}
//             </p>
//           )}
//         </form>

//         <p className="text-center text-sm text-[#5d4037] mt-6">
//           Already have an account?{' '}
//           <span
//             onClick={() => navigate('/login')}
//             className="text-[#8d6e63] font-semibold cursor-pointer hover:underline"
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Signup;
