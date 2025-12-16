
import { useContext, useState, useEffect, useRef } from "react";
import { SellerContext } from "../SellerContext";
import { Bell, MessageSquare, Settings, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const { seller, setSeller } = useContext(SellerContext);
  const navigate = useNavigate();

  const [dropdown, setDropdown] = useState(null);
  const [previewImg, setPreviewImg] = useState(seller?.profilePic || "");
  const fileInputRef = useRef(null);
  const menuRef = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("seller");
    setSeller(null);
    navigate("/seller/login");
  };

  // 👇 New Function — Changeable Profile Picture
  const handleProfileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const previewURL = URL.createObjectURL(file);
    setPreviewImg(previewURL);

    // OPTIONAL: Save to backend later
    // Upload API here...
  };

  return (
    <div
      className="
        sticky top-0 z-50
        w-full
        bg-gradient-to-r from-[#4e342e] via-[#6d4c41] to-[#8d6e63]
        shadow-lg
        backdrop-blur-md
        border-b border-[#795548]/30
        flex items-center justify-between
        px-6 py-4"
    >
      {/* Left */}
      <h2 className="text-2xl font-semibold text-white drop-shadow-md">
        Hello, {seller?.name || "Seller"} 👋
      </h2>

      {/* Search */}
      <div
        className="
        flex items-center 
        bg-white/20 backdrop-blur-md 
        px-4 py-2 
        rounded-full w-80
        border border-white/30
        shadow-inner"
      >
        <Search size={20} className="text-white" />
        <input
          type="text"
          placeholder="Search products..."
          className="bg-transparent ml-2 outline-none w-full text-white placeholder-white/80"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-6" ref={menuRef}>
        {/* Notification */}
        <div className="relative">
          <button
            className="text-white hover:text-gray-200 transition"
            onClick={() =>
              setDropdown(dropdown === "notif" ? null : "notif")
            }
          >
            <Bell size={24} />
          </button>

          {dropdown === "notif" && (
            <div className="absolute right-0 mt-3 w-64 bg-white shadow-xl rounded-xl p-4 border">
              <h3 className="font-semibold text-gray-800">Notifications</h3>
              <p className="text-sm text-gray-600 mt-2">No new notifications.</p>
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="relative">
          <button
            className="text-white hover:text-gray-200 transition"
            onClick={() => setDropdown(dropdown === "msg" ? null : "msg")}
          >
            <MessageSquare size={24} />
          </button>

          {dropdown === "msg" && (
            <div className="absolute right-0 mt-3 w-64 bg-white shadow-xl rounded-xl p-4 border">
              <h3 className="font-semibold text-gray-800">Messages</h3>
              <p className="text-sm text-gray-600 mt-2">No new messages.</p>
            </div>
          )}
        </div>

        {/* Settings */}
        <div className="relative">
          <button
            className="text-white hover:text-gray-200 transition"
            onClick={() =>
              setDropdown(dropdown === "settings" ? null : "settings")
            }
          >
            <Settings size={24} />
          </button>

          {dropdown === "settings" && (
            <div className="absolute right-0 mt-3 w-64 bg-white shadow-xl rounded-xl p-4 border">
              <h3 className="font-semibold text-gray-800">Settings</h3>
              <p className="text-sm text-gray-600 mt-2">Feature coming soon.</p>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="relative">
          <img
            src={previewImg || "https://via.placeholder.com/40"}
            className="w-11 h-11 rounded-full border-2 border-white cursor-pointer shadow-md"
            onClick={() =>
              setDropdown(dropdown === "profile" ? null : "profile")
            }
          />

          {/* Hidden Image Input */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleProfileChange}
          />

          {dropdown === "profile" && (
            <div className="absolute right-0 mt-3 w-48 bg-white shadow-xl rounded-xl p-3 border">

              {/* View Profile */}
              <button
                onClick={() => navigate("/seller/profile")}
                className="block w-full text-left px-2 py-2 hover:bg-gray-100 rounded-md"
              >
                View Profile
              </button>

              {/* Edit Profile */}
              <button
                onClick={() => navigate("/seller/profile/edit")}
                className="block w-full text-left px-2 py-2 hover:bg-gray-100 rounded-md"
              >
                Edit Profile
              </button>

              {/* Upload Picture */}
              <button
                onClick={() => fileInputRef.current.click()}
                className="block w-full text-left px-2 py-2 hover:bg-gray-100 rounded-md"
              >
                Change Picture
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="block w-full text-left px-2 py-2 text-red-600 hover:bg-red-100 rounded-md"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
