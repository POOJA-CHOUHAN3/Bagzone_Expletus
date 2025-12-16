import { useEffect, useState } from "react";
import { getSellerRequests, approveProduct, rejectProduct } from "../../api/adminApi";

export default function SellerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const data = await getSellerRequests();
      setRequests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    await approveProduct(id);
    fetchRequests();
  };

  const handleReject = async (id) => {
    const reason = prompt("Enter rejection reason:");
    if (reason) {
      await rejectProduct(id, reason);
      fetchRequests();
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Seller Product Requests</h2>
      {requests.length === 0 ? <p>No requests</p> : (
        <ul>
          {requests.map(req => (
            <li key={req._id}>
              {req.name} - {req.seller.name} 
              <button onClick={() => handleApprove(req._id)}>Approve</button>
              <button onClick={() => handleReject(req._id)}>Reject</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
