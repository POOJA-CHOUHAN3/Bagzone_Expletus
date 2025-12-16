import { useContext, useState } from "react";
import { SellerContext } from "../SellerContext";
import { useNavigate } from "react-router-dom";

export default function EditProfilePage() {
  const { seller, setSeller } = useContext(SellerContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: seller?.name || "",
    email: seller?.email || "",
    phone: seller?.phone || "",
    address: seller?.address || "",
    bio: seller?.bio || "",
    storeName: seller?.storeName || "",
    website: seller?.website || "",
    facebook: seller?.facebook || "",
    instagram: seller?.instagram || "",
    twitter: seller?.twitter || "",
    photo: seller?.photo || "",
    banner: seller?.banner || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Upload profile photo
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      setForm({ ...form, photo: reader.result });
    };

    reader.readAsDataURL(file);
  };

  // Upload banner
  const handleBannerUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      setForm({ ...form, banner: reader.result });
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setSeller(form);
    localStorage.setItem("seller", JSON.stringify(form));
    navigate("/profile");
  };

  return (
    <div className="p-6 flex justify-center">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-3xl">

        {/* Banner Upload */}
        <div className="w-full h-40 bg-gray-200 rounded-xl overflow-hidden relative">
          <img
            src={form.banner || "/default-banner.jpg"}
            className="w-full h-full object-cover"
          />
          <input
            type="file"
            onChange={handleBannerUpload}
            className="absolute bottom-2 left-2 bg-white p-1 rounded"
          />
        </div>

        {/* Profile Picture Upload */}
        <div className="flex justify-center -mt-12">
          <img
            src={form.photo || "/default-avatar.jpg"}
            className="w-24 h-24 rounded-full border-4 border-white shadow"
          />
        </div>

        <div className="flex justify-center mt-2">
          <input type="file" onChange={handlePhotoUpload} />
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Input label="Name" name="name" value={form.name} onChange={handleChange} />
          <Input label="Email" name="email" value={form.email} onChange={handleChange} />
          <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
          <Input label="Address" name="address" value={form.address} onChange={handleChange} />
          <Input label="Store Name" name="storeName" value={form.storeName} onChange={handleChange} />
          <Input label="Website" name="website" value={form.website} onChange={handleChange} />
        </div>

        {/* Social */}
        <h3 className="font-semibold mt-6 mb-2">Social Links</h3>
        <Input label="Facebook" name="facebook" value={form.facebook} onChange={handleChange} />
        <Input label="Instagram" name="instagram" value={form.instagram} onChange={handleChange} />
        <Input label="Twitter" name="twitter" value={form.twitter} onChange={handleChange} />

        {/* Bio */}
        <h3 className="font-semibold mt-6 mb-2">Bio</h3>
        <textarea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          className="w-full border p-2 rounded h-24"
        />

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg text-lg shadow"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

function Input({ label, name, value, onChange }) {
  return (
    <label className="block">
      <span className="font-medium">{label}</span>
      <input
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border p-2 rounded mt-1"
      />
    </label>
  );
}
