
"use client";

import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";
import InventoryTable from "../../components/InventoryTable";
import AddProductModal from "../../components/AddProductModal";
import { useProducts } from "./context/ProductContext";
import { useState } from "react";
import {
  Package,
  AlertTriangle,
  Layers,
  DollarSign,
} from "lucide-react";

export default function Dashboard() {
  const { products, addProduct } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.quantity || 0),
    0
  );

  const lowStock = products.filter(
    (product) =>
      Number(product.quantity) > 0 &&
      Number(product.quantity) <= 5
  ).length;

  const outOfStock = products.filter(
    (product) => Number(product.quantity) === 0
  ).length;

  const inventoryValue = products.reduce(
    (total, product) =>
      total +
      Number(product.price || 0) *
        Number(product.quantity || 0),
    0
  );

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
          title="Dashboard"
          subtitle="Welcome back! Here's your inventory overview."
        />

        <div className="stats-grid">
          <StatCard
            title="Total Products"
            value={totalProducts}
            icon={Package}
          />

          <StatCard
            title="Total Stock"
            value={totalStock}
            icon={Layers}
          />

          <StatCard
            title="Low Stock"
            value={lowStock}
            icon={AlertTriangle}
          />

          <StatCard
            title="Inventory Value"
            value={`₦${inventoryValue.toLocaleString()}`}
            icon={DollarSign}
          />
        </div>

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
