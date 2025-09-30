import { createContext, useEffect, useState } from "react";
import api from "./axios"; 
export const UserProduct = createContext();

export default function Context(props) {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  const getProduct = async () => {
    try {
      const { data } = await api.get("/products");  
      setProduct(data);
    } catch (err) {
      console.log("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    getProduct();
  }, []);

  return (
    <UserProduct.Provider value={[product, setProduct]}>
      {props.children}
    </UserProduct.Provider>
  );
}
