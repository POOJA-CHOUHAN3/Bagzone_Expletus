// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function AdminRegister() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//   });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await axios.post("http://localhost:5000/api/admin/register", form);
//       alert("Admin registered successfully!");
//       navigate("/admin/login");
//     } catch (err) {
//   console.log("REGISTER ERROR:", err.response?.data);
//   alert(err.response?.data?.message || "Registration failed");
// }
//  finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#5c3b20] to-[#3a2414] p-4">
//       <div className="w-full max-w-md bg-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-white/20">
        
//         {/* Title */}
//         <h2 className="text-3xl font-bold text-center text-white mb-6">
//           Admin Registration
//         </h2>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
//           <div>
//             <label className="text-white font-medium">Name</label>
//             <input
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               placeholder="Admin Name"
//               required
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70
//               focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             />
//           </div>

//           <div>
//             <label className="text-white font-medium">Email</label>
//             <input
//               name="email"
//               type="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="Email Address"
//               required
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70
//               focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             />
//           </div>

//           <div>
//             <label className="text-white font-medium">Password</label>
//             <input
//               name="password"
//               type="password"
//               value={form.password}
//               onChange={handleChange}
//               placeholder="Password"
//               required
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70
//               focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             />
//           </div>

//           <div>
//             <label className="text-white font-medium">Phone</label>
//             <input
//               name="phone"
//               value={form.phone}
//               onChange={handleChange}
//               placeholder="Phone Number"
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70
//               focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             />
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full mt-4 bg-[#8b5e3c] hover:bg-[#6e462b] text-white font-semibold py-3 rounded-lg
//             transition-all duration-300 shadow-md hover:shadow-xl disabled:opacity-50"
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </form>

//         {/* Login Link */}
//         <p className="text-center text-white/80 mt-4">
//           Already have an account?{" "}
//           <span
//             className="text-[#d6a77a] font-semibold cursor-pointer hover:underline"
//             onClick={() => navigate("/admin/login")}
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }


// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function AdminRegister() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//     role: "admin",
//     permissions: [],
//     mfaEnabled: false,
//     profileImage: null,
//   });

//   const [previewImage, setPreviewImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const roles = ["superadmin", "admin", "manager", "editor"];
//   const permissionsList = [
//     "manage_products",
//     "approve_products",
//     "manage_categories",
//     "manage_brands",
//     "manage_materials",
//     "manage_admins",
//   ];

//   // Handle form changes
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     if (name === "permissions") {
//       if (checked) {
//         setFormData({ ...formData, permissions: [...formData.permissions, value] });
//       } else {
//         setFormData({
//           ...formData,
//           permissions: formData.permissions.filter((p) => p !== value),
//         });
//       }
//       return;
//     }

//     if (name === "mfaEnabled") {
//       setFormData({ ...formData, mfaEnabled: checked });
//       return;
//     }

//     setFormData({ ...formData, [name]: value });
//   };

//   // Handle image upload
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     setFormData({ ...formData, profileImage: file });
//     setPreviewImage(URL.createObjectURL(file));
//   };

//   // Submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const data = new FormData();

//       data.append("name", formData.name);
//       data.append("email", formData.email);
//       data.append("password", formData.password);
//       data.append("phone", formData.phone || "");
//       data.append("role", formData.role);
//       data.append("mfaEnabled", formData.mfaEnabled);

//       formData.permissions.forEach((perm) => data.append("permissions", perm));

//       if (formData.profileImage) {
//         data.append("profileImage", formData.profileImage);
//       }

//       const res = await axios.post("http://localhost:5000/api/admin/register", data, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       alert("Admin registered successfully!");
//       navigate("/admin/login");
//     } catch (err) {
//       console.error("REGISTER ERROR:", err.response?.data);
//       alert(err.response?.data?.message || "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#5c3b20] to-[#3a2414] p-4">
//       <div className="w-full max-w-md bg-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-white/20">
//         <h2 className="text-3xl font-bold text-center text-white mb-6">Admin Registration</h2>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//           {/* Profile Image */}
//           <div>
//             <label className="text-white font-medium">Profile Image</label>
//             <input type="file" accept="image/*" onChange={handleImageUpload} />
//             {previewImage && (
//               <img src={previewImage} alt="Preview" className="mt-2 w-24 h-24 object-cover rounded-full" />
//             )}
//           </div>

//           {/* Name */}
//           <div>
//             <label className="text-white font-medium">Name</label>
//             <input
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               placeholder="Admin Name"
//               required
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="text-white font-medium">Email</label>
//             <input
//               name="email"
//               type="email"
//               value={formData.email}
//               onChange={handleChange}
//               placeholder="Email Address"
//               required
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="text-white font-medium">Password</label>
//             <input
//               name="password"
//               type="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="Password"
//               required
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             />
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="text-white font-medium">Phone</label>
//             <input
//               name="phone"
//               value={formData.phone}
//               onChange={handleChange}
//               placeholder="Phone Number"
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             />
//           </div>

//           {/* Role */}
//           <div>
//             <label className="text-white font-medium">Role</label>
//             <select
//               name="role"
//               value={formData.role}
//               onChange={handleChange}
//               className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
//             >
//               {roles.map((r) => (
//                 <option key={r} value={r}>{r}</option>
//               ))}
//             </select>
//           </div>

//           {/* Permissions */}
//           <div>
//             <label className="text-white font-medium">Permissions</label>
//             <div className="flex flex-wrap gap-2 mt-1">
//               {permissionsList.map((perm) => (
//                 <label key={perm} className="flex items-center gap-1 text-white">
//                   <input
//                     type="checkbox"
//                     name="permissions"
//                     value={perm}
//                     checked={formData.permissions.includes(perm)}
//                     onChange={handleChange}
//                   />
//                   {perm}
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* MFA */}
//           <div>
//             <label className="flex items-center gap-2 text-white">
//               <input
//                 type="checkbox"
//                 name="mfaEnabled"
//                 checked={formData.mfaEnabled}
//                 onChange={handleChange}
//               />
//               Enable MFA (Two-Factor Authentication)
//             </label>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full mt-4 bg-[#8b5e3c] hover:bg-[#6e462b] text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-xl disabled:opacity-50"
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </form>

//         <p className="text-center text-white/80 mt-4">
//           Already have an account?{" "}
//           <span
//             className="text-[#d6a77a] font-semibold cursor-pointer hover:underline"
//             onClick={() => navigate("/admin/login")}
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    profileImage: null,
  });

  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, profileImage: file });
    setPreviewImage(URL.createObjectURL(file));
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("phone", formData.phone || "");
      if (formData.profileImage) data.append("profileImage", formData.profileImage);

      const res = await axios.post("http://localhost:5000/admin/register", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Admin registered successfully!");
      navigate("/admin/login");
    } catch (err) {
      console.error("REGISTER ERROR:", err.response?.data);
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#5c3b20] to-[#3a2414] p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-8 border border-white/20">
        <h2 className="text-3xl font-bold text-center text-white mb-6">Admin Registration</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Profile Image */}
          <div>
            <label className="text-white font-medium">Profile Image</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            {previewImage && (
              <img src={previewImage} alt="Preview" className="mt-2 w-24 h-24 object-cover rounded-full" />
            )}
          </div>

          {/* Name */}
          <div>
            <label className="text-white font-medium">Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Admin Name"
              required
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-white font-medium">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-white font-medium">Password</label>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-white font-medium">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#d6a77a]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-[#8b5e3c] hover:bg-[#6e462b] text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-xl disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-white/80 mt-4">
          Already have an account?{" "}
          <span
            className="text-[#d6a77a] font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/admin/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
