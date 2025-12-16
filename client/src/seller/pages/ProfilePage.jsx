import { useContext } from "react";
import { SellerContext } from "../SellerContext";

export default function ProfilePage() {
  const { seller } = useContext(SellerContext);

  return (
    <div className="p-6 flex justify-center">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-3xl">
        
        {/* Banner */}
        <div className="w-full h-48 bg-gray-200 rounded-xl overflow-hidden">
          <img
            src={seller?.banner || "/default-banner.jpg"}
            alt="Store Banner"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Avatar */}
        <div className="flex justify-center -mt-14">
          <img
            src={seller?.photo || "/default-avatar.jpg"}
            className="w-28 h-28 rounded-full border-4 border-white shadow"
          />
        </div>

        <h2 className="text-center text-2xl font-bold mt-4">{seller?.name}</h2>
        <p className="text-center text-gray-500">{seller?.email}</p>

        {/* Bio */}
        <p className="mt-4 text-center text-gray-700 italic">
          {seller?.bio || "No bio added."}
        </p>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <ProfileInfo label="Store Name" value={seller?.storeName} />
          <ProfileInfo label="Phone" value={seller?.phone} />
          <ProfileInfo label="Address" value={seller?.address} />
          <ProfileInfo label="Website" value={seller?.website} />
        </div>

        {/* Social Links */}
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Social Links</h3>
          <ul className="space-y-2 text-blue-600">
            {seller?.facebook && <li>Facebook: {seller.facebook}</li>}
            {seller?.instagram && <li>Instagram: {seller.instagram}</li>}
            {seller?.twitter && <li>Twitter: {seller.twitter}</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ProfileInfo({ label, value }) {
  return (
    <div className="p-4 bg-gray-100 rounded-md">
      <p className="text-sm text-gray-400">{label}</p>
      <p className="text-gray-700 font-medium">{value || "Not provided"}</p>
    </div>
  );
}
