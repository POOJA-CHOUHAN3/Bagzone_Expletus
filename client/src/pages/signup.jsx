// import { useState } from "react";
// import axios from "axios";
// import Cookies from "js-cookie";
// import { Link, useNavigate } from "react-router-dom";

// export default function SignupPage() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     fname: "",
//     lname: "",
//     mobile: "",
//     email: "",
//     password: "",
//     address: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/auth/register",
//         formData
//       );

//       alert("Registration Successful!");

//       // ⭐ Save token into cookies (Frontend)
//       Cookies.set("token", res.data.token, {
//         expires: 7,
//         secure: true,
//         sameSite: "strict",
//       });

//       navigate("/login");
//     } catch (error) {
//       alert(error.response?.data?.message || "Registration Failed");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#f3e8da] px-3">

//       <div className="w-full max-w-sm bg-white/95 backdrop-blur-lg shadow-xl rounded-2xl p-8">

//         <h2 className="text-2xl font-bold text-center text-[#6b4f3f] mb-6">
//           Create Your Bagzon Account
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           <input type="text" name="fname" placeholder="First Name"
//             value={formData.fname} onChange={handleChange} required className="w-full p-3 border rounded" />

//           <input type="text" name="lname" placeholder="Last Name"
//             value={formData.lname} onChange={handleChange} required className="w-full p-3 border rounded" />

//           <input type="tel" name="mobile" placeholder="Mobile"
//             value={formData.mobile} onChange={handleChange} required className="w-full p-3 border rounded" />

//           <input type="email" name="email" placeholder="Email"
//             value={formData.email} onChange={handleChange} required className="w-full p-3 border rounded" />

//           <input type="password" name="password" placeholder="Password"
//             value={formData.password} onChange={handleChange} required className="w-full p-3 border rounded" />

//           <input type="text" name="address" placeholder="Address"
//             value={formData.address} onChange={handleChange} required className="w-full p-3 border rounded" />

//           <button type="submit" className="w-full bg-brown-500 text-yellow py-3 rounded">
//             Create Account
//           </button>

//         </form>

//         <p className="text-center mt-4 text-sm">
//           Already have an account? <Link to="/login">Login here</Link>
//         </p>

//       </div>
//     </div>
//   );
// }



import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    mobile: "",
    email: "",
    password: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/auth/register",
        formData
      );

      alert("Registration Successful!");

      
      // redirect to login page
      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed!");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3e8da] px-3">

      <div className="w-full max-w-sm bg-white/95 backdrop-blur-lg shadow-xl rounded-2xl p-8 border border-[#c8b6a6]">

        <h2 className="text-2xl font-bold text-center text-[#6b4f3f] mb-6 tracking-wide">
          Create Your Bagzon Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* FIRST NAME */}
          <div>
            <label className="text-xs font-semibold text-[#5b4539]">First Name</label>
            <input
              type="text"
              name="fname"
              value={formData.fname}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-[#f7efe7] border border-[#d9c5b8] rounded-lg shadow-sm focus:ring-2 focus:ring-[#b08968] text-sm"
              placeholder="Enter first name"
              required
            />
          </div>

          {/* LAST NAME */}
          <div>
            <label className="text-xs font-semibold text-[#5b4539]">Last Name</label>
            <input
              type="text"
              name="lname"
              value={formData.lname}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-[#f7efe7] border border-[#d9c5b8] rounded-lg shadow-sm focus:ring-2 focus:ring-[#b08968] text-sm"
              placeholder="Enter last name"
              required
            />
          </div>

          {/* MOBILE */}
          <div>
            <label className="text-xs font-semibold text-[#5b4539]">Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-[#f7efe7] border border-[#d9c5b8] rounded-lg shadow-sm focus:ring-2 focus:ring-[#b08968] text-sm"
              placeholder="Enter mobile number"
              required
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-xs font-semibold text-[#5b4539]">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-[#f7efe7] border border-[#d9c5b8] rounded-lg shadow-sm focus:ring-2 focus:ring-[#b08968] text-sm"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-xs font-semibold text-[#5b4539]">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-[#f7efe7] border border-[#d9c5b8] rounded-lg shadow-sm focus:ring-2 focus:ring-[#b08968] text-sm"
              placeholder="Enter password"
              required
            />
          </div>

          {/* ADDRESS */}
          <div>
            <label className="text-xs font-semibold text-[#5b4539]">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-[#f7efe7] border border-[#d9c5b8] rounded-lg shadow-sm focus:ring-2 focus:ring-[#b08968] text-sm"
              placeholder="Enter address"
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-[#602716] via-[#a0765d] to-[#6b4f3f]
            text-white rounded-lg font-medium text-sm
            shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
          >
            Create Account
          </button>

        </form>

        <p className="text-center mt-5 text-[#6b4f3f] text-sm">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold hover:underline">
            Login here
          </Link>
        </p>

      </div>

    </div>
  );
}

