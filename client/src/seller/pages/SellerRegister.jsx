
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function SellerRegister() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     mobile: "",
//     password: "",
//     gstNumber: "",
//     street: "",
//     city: "",
//     state: "",
//     pincode: "",
//     accountNumber: "",
//     ifscCode: "",
//     bankName: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const handleChange = (e) => {
//     setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault(); // Prevent page reload
//     setErrorMsg("");
//     setLoading(true);

//     const sellerData = {
//       name: form.name,
//       email: form.email,
//       mobile: form.mobile,
//       password: form.password,
//       gstNumber: form.gstNumber,
//       address: {
//         street: form.street,
//         city: form.city,
//         state: form.state,
//         pincode: form.pincode,
//       },
//       bankDetails: {
//         accountNumber: form.accountNumber || undefined,
//         ifscCode: form.ifscCode || undefined,
//         bankName: form.bankName || undefined,
//       },
//     };

//     try {
//       console.log("Sending sellerData:", sellerData);
//       const { data } = await axios.post(
//         "http://localhost:5000/seller/register",
//         sellerData,
//         { headers: { "Content-Type": "application/json" } }
//       );

//       console.log("Response from backend:", data);

//       // Accept both boolean true or string "true" just in case:
//       if (data && (data.success === true || data.success === "true")) {
//         // navigate immediately; no alert, no timer
//         navigate("/seller/login", { replace: true });
//       } else {
//         setErrorMsg(data?.message || "Registration failed");
//       }
//     } catch (err) {
//       console.error("Register error:", err);
//       // If network / CORS issue, err.response may be undefined
//       setErrorMsg(err.response?.data?.message || err.message || "Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4">
//       <form onSubmit={handleSubmit} style={{width: 480, background: "#fff", padding: 20, borderRadius: 8, boxShadow: "0 2px 10px rgba(0,0,0,0.08)"}}>
//         <h2 style={{textAlign:"center", marginBottom:16}}>Seller Registration</h2>

//         {errorMsg && <div style={{color:"crimson", marginBottom:12}}>{errorMsg}</div>}

//         {[
//           {name:"name", label:"Name"},
//           {name:"email", label:"Email"},
//           {name:"mobile", label:"Mobile"},
//           {name:"password", label:"Password", type:"password"},
//           {name:"gstNumber", label:"GST Number"},
//           {name:"street", label:"Street"},
//           {name:"city", label:"City"},
//           {name:"state", label:"State"},
//           {name:"pincode", label:"Pincode"},
//         ].map(field => (
//           <div key={field.name} style={{marginBottom:10}}>
//             <label style={{display:"block", marginBottom:6}}>{field.label}</label>
//             <input
//               name={field.name}
//               type={field.type || "text"}
//               value={form[field.name]}
//               onChange={handleChange}
//               required
//               style={{width:"100%", padding:8, borderRadius:4, border:"1px solid #ddd"}}
//             />
//           </div>
//         ))}

//         <button type="submit" disabled={loading} style={{width:"100%", padding:10, background:"#e11d48", color:"#fff", border:"none", borderRadius:6}}>
//           {loading ? "Registering..." : "Register Seller"}
//         </button>
//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function SellerRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    gstNumber: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    accountNumber: "",
    ifscCode: "",
    bankName: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const sellerData = {
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      password: form.password,
      gstNumber: form.gstNumber,
      address: {
        street: form.street,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
      },
      bankDetails: {
        accountNumber: form.accountNumber || undefined,
        ifscCode: form.ifscCode || undefined,
        bankName: form.bankName || undefined,
      },
    };

    try {
      const { data } = await axios.post(
        "http://localhost:5000/seller/register",
        sellerData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (data && (data.success === true || data.success === "true")) {
        navigate("/seller/login", { replace: true });
      } else {
        setErrorMsg(data?.message || "Registration failed");
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || err.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "name", label: "Name" },
    { name: "email", label: "Email" },
    { name: "mobile", label: "Mobile" },
    { name: "password", label: "Password", type: "password" },
    { name: "gstNumber", label: "GST Number" },
    { name: "street", label: "Street" },
    { name: "city", label: "City" },
    { name: "state", label: "State" },
    { name: "pincode", label: "Pincode" },
    { name: "accountNumber", label: "Account Number" },
  { name: "ifscCode", label: "IFSC Code" },
  { name: "bankName", label: "Bank Name" },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-8 border border-amber-200"
      >
        <h2 className="text-3xl font-bold text-center text-amber-800 mb-6 tracking-wide">
          Seller Registration
        </h2>
      
        {errorMsg && (
          <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-center">
            {errorMsg}
          </div>
        )}

        {fields.map((field) => (
          <div key={field.name} className="mb-4">
            <label className="block mb-1 font-medium text-gray-700">
              {field.label}
            </label>
            <input
              name={field.name}
              type={field.type || "text"}
              value={form[field.name]}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 mt-2 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-xl shadow-md transition disabled:opacity-50"
        >
          {loading ? "Registering..." : "Register Seller"}
        </button>
      </form>
    </div>
  );
}
