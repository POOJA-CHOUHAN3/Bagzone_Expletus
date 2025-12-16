
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

export const SellerContext = createContext();

export const SellerProvider = ({ children }) => {
  const [seller, setSeller] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check seller login status using cookie
  useEffect(() => {
    const fetchSeller = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/seller/login",
          { withCredentials: true }
        );

        if (data.success) {
          setSeller(data.seller);
        } else {
          setSeller(null);
        }
      } catch (error) {
        setSeller(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSeller();
  }, []);

  // Important: Don't render app until seller check is done
  if (loading) return null;

  return (
    <SellerContext.Provider value={{ seller, setSeller }}>
      {children}
    </SellerContext.Provider>
  );
};

export const useSeller = () => useContext(SellerContext);
