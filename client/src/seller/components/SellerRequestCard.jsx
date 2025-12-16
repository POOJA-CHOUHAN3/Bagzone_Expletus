import React from "react";

export default function SellerRequestCard({ request, onApprove, onReject }) {
  return (
    <div className="bg-[#8b5e3c]/20 p-4 rounded-lg shadow-md flex flex-col gap-2">
      <h4 className="font-semibold text-lg">{request.name}</h4>
      <p>Seller: {request.seller.name}</p>
      <p>Category: {request.category}</p>
      <div className="flex gap-2 mt-2">
        <button
          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
          onClick={() => onApprove(request._id)}
        >
          Approve
        </button>
        <button
          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          onClick={() => onReject(request._id)}
        >
          Reject
        </button>
      </div>
    </div>
  );
}
