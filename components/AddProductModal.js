
"use client";

import { useState } from "react";
import { X, PackagePlus } from "lucide-react";

export default function AddProductModal({ isOpen, onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "",
    category: "Electronics",
    sku: "",
    price: "",
    quantity: "",
    description: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity)
    });

    setForm({
      name: "",
      category: "Electronics",
      sku: "",
      price: "",
      quantity: "",
      description: ""
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="product-modal">
        <div className="modal-header">
          <div>
            <div className="modal-icon">
              <PackagePlus size={22} />
            </div>
            <h2>Add New Product</h2>
            <p>Enter the details of your inventory item.</p>
          </div>

          <button className="icon-button" onClick={onClose}>
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Product Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Samsung Galaxy A15"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Electronics</option>
            <option>Clothing</option>
            <option>Food & Groceries</option>
            <option>Home & Kitchen</option>
            <option>Beauty & Personal Care</option>
          </select>

          <label>SKU / Product Code</label>
          <input
            name="sku"
            value={form.sku}
            onChange={handleChange}
            placeholder="e.g. ELC-006"
            required
          />

          <div className="modal-form-grid">
            <div>
              <label>Price (₦)</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="25000"
                min="0"
                required
              />
            </div>

            <div>
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                placeholder="20"
                min="0"
                required
              />
            </div>
          </div>

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Write a short product description..."
            rows="3"
          />

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              <PackagePlus size={17} />
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
