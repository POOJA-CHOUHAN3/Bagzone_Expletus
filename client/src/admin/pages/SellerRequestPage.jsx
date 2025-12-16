import React, { useEffect, useState } from "react";
import axios from "axios";
import SellerRequestCard from "../../seller/components/SellerRequestCard";

export default function AdminSellerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/admin/seller-requests") // Backend endpoint
      .then((res) => setRequests(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleApprove = (id) => {
    axios
      .post(`http://localhost:5000/admin/seller-requests/${id}/approve`)
      .then(() => {
        setRequests(requests.filter((r) => r._id !== id));
      })
      .catch((err) => console.error(err));
  };

  const handleReject = (id) => {
    axios
      .post(`http://localhost:5000/admin/seller-requests/${id}/reject`)
      .then(() => {
        setRequests(requests.filter((r) => r._id !== id));
      })
      .catch((err) => console.error(err));
  };

  if (loading) return <p>Loading seller requests...</p>;

  if (!requests.length) return <p>No pending seller requests.</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-[#d6a77a]">Seller Requests</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {requests.map((request) => (
          <SellerRequestCard
            key={request._id}
            request={request}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        ))}
      </div>
    </div>
  );
}
