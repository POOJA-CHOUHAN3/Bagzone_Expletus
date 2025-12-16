import { Navigate } from "react-router-dom";
import { useSeller } from "../SellerContext";

const SellerProtectedRoute = ({ children }) => {
  const { seller } = useSeller();
  if (!seller) return <Navigate to="/seller/login" />;
  return children;
};

export default SellerProtectedRoute;
