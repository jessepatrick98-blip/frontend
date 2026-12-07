
"use client";

import { useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Header from "../../../components/Header";
import InventoryTable from "../../../components/InventoryTable";
import AddProductModal from "../../../components/AddProductModal";
import { useProducts } from "../context/ProductContext";

export default function InventoryPage() {
  const { products, addProduct } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddProduct = (product) => {
    addProduct({
      ...product,
      price: Number(product.price),
      quantity: Number(product.quantity),
    });

    setIsModalOpen(false);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <Header
          title="Inventory"
          subtitle="View and manage all your products"
        />

        <InventoryTable
          products={products}
          onAddClick={() => setIsModalOpen(true)}
        />

        <AddProductModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddProduct}
        />
      </main>
    </div>
  );
}
