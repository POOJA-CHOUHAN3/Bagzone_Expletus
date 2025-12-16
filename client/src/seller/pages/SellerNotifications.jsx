import React from "react";
import SellerSidebar from "../components/SellerSidebar";

export default function SellerNotifications() {
  return (
    <div className="flex bg-[#FAF5EE] min-h-screen">

      {/* Sidebar */}
      <SellerSidebar />

      {/* Main Content */}
      <section className="flex-grow p-10">

        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#8B5E3C] to-[#6F4327] text-white p-8 rounded-xl shadow-xl mb-10">
          <h1 className="text-4xl font-extrabold mb-2">Stock Notifications 🔔</h1>
          <p className="text-lg opacity-90">
            Stay updated about low stock alerts and important updates.
          </p>
        </div>

        {/* Notification List */}
        <div className="bg-white p-6 rounded-xl shadow-xl border border-[#EADBC8]">
          <ul className="divide-y divide-[#EADBC8]">
            <li className="p-4 text-[#6F4327] opacity-80">
              No notifications yet.
            </li>
          </ul>
        </div>

      </section>
    </div>
  );
}
