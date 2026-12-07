
"use client";

import Sidebar from "../../../components/Sidebar";
import Header from "../../../components/Header";
import StatCard from "../../../components/StatCard";
import { useProducts } from "../context/ProductContext";
import { Package, Layers, AlertTriangle, DollarSign } from "lucide-react";

export default function AnalyticsPage() {
  const { products } = useProducts();

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + Number(p.quantity || 0), 0);
  const lowStock = products.filter(p => Number(p.quantity) > 0 && Number(p.quantity) <= 10).length;
  const inventoryValue = products.reduce((sum, p) => sum + Number(p.price || 0) * Number(p.quantity || 0), 0);

  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <Header title="Analytics" subtitle="Inventory performance and insights" />

        <div className="stats-grid">
          <StatCard title="Total Products" value={totalProducts} icon={Package} />
          <StatCard title="Total Stock" value={totalStock} icon={Layers} />
          <StatCard title="Low Stock" value={lowStock} icon={AlertTriangle} />
          <StatCard title="Inventory Value" value={`₦${inventoryValue.toLocaleString()}`} icon={DollarSign} />
        </div>

        <section className="analytics-panel">
          <h2>Category Distribution</h2>
          {categories.map(category => {
            const count = products.filter(p => p.category === category).length;
            const percentage = totalProducts ? (count / totalProducts) * 100 : 0;

            return (
              <div className="analytics-row" key={category}>
                <div className="analytics-label">
                  <span>{category}</span>
                  <strong>{count} products</strong>
                </div>
                <div className="analytics-track">
                  <div className="analytics-fill" style={{ width: `${percentage}%` }} />
                </div>
              </div>
            );
          })}
          {categories.length === 0 && <p>No analytics data available yet.</p>}
        </section>
      </main>
    </div>
  );
}
