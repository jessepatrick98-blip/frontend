
"use client";

import Sidebar from "../../../components/Sidebar";
import Header from "../../../components/Header";
import { useProducts } from "../context/ProductContext";
import { Package } from "lucide-react";

export default function CategoriesPage() {
  const { products } = useProducts();

  const categories = [...new Set(
    products.map((product) => product.category).filter(Boolean)
  )];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="main-content">
        <Header
          title="Categories"
          subtitle="Organize and manage your inventory categories"
        />

        <div className="category-grid">
          {categories.map((category) => {
            const categoryProducts = products.filter(
              (product) => product.category === category
            );

            const totalValue = categoryProducts.reduce(
              (total, product) =>
                total +
                Number(product.price || 0) *
                Number(product.quantity || 0),
              0
            );

            return (
              <div className="category-card" key={category}>
                <div className="category-icon">
                  <Package size={25} />
                </div>

                <h3>{category}</h3>

                <p>
                  {categoryProducts.length} Products
                </p>

                <strong>
                  ₦{totalValue.toLocaleString()}
                </strong>

                <span>Inventory Value</span>
              </div>
            );
          })}

          {categories.length === 0 && (
            <p>No categories available yet.</p>
          )}
        </div>
      </main>
    </div>
  );
}
