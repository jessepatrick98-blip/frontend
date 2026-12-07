
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ProductContext = createContext(null);

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Keep compatibility with components that currently use product.id
const formatProduct = (product) => ({
  ...product,
  id: product._id || product.id,
});

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET ALL PRODUCTS
  const fetchProducts = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not fetch products");
      }

      setProducts((data.products || []).map(formatProduct));
    } catch (err) {
      setError(err.message || "Failed to connect to backend");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // POST - CREATE PRODUCT
  const addProduct = async (productData) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not create product");
      }

      setProducts((current) => [
        formatProduct(data.product),
        ...current,
      ]);

      return data.product;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // PUT - UPDATE PRODUCT
  const updateProduct = async (id, updatedData) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not update product");
      }

      setProducts((current) =>
        current.map((product) =>
          product.id === id
            ? formatProduct(data.product)
            : product
        )
      );

      return data.product;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // DELETE - REMOVE PRODUCT
  const deleteProduct = async (id) => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not delete product");
      }

      setProducts((current) =>
        current.filter((product) => product.id !== id)
      );

      return true;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        fetchProducts,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useProducts must be used inside ProductProvider"
    );
  }

  return context;
}
