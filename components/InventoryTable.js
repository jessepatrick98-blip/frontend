
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import { useProducts } from "../src/app/context/ProductContext";

export default function InventoryTable({
  products = [],
  onAddClick,
}) {
  const { updateProduct, deleteProduct } = useProducts();

  // States
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [editingProduct, setEditingProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  const [editForm, setEditForm] = useState({
    name: "",
    sku: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
  });

  // Categories
  const categories = useMemo(() => {
    return [
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ].sort();
  }, [products]);

  // Search and filter
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const query = search.toLowerCase();

      const matchesSearch =
        product.name?.toLowerCase().includes(query) ||
        product.category?.toLowerCase().includes(query) ||
        product.sku?.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === "All" ||
        product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  // Stock status
  const getStatus = (quantity) => {
    const stock = Number(quantity || 0);

    if (stock === 0) {
      return {
        label: "Out of stock",
        className: "out-of-stock",
      };
    }

    if (stock <= 10) {
      return {
        label: "Low stock",
        className: "low-stock",
      };
    }

    return {
      label: "In stock",
      className: "in-stock",
    };
  };

  // Start editing
  const startEditing = (product) => {
    setActionError("");
    setEditingProduct(product);

    setEditForm({
      name: product.name || "",
      sku: product.sku || "",
      category: product.category || "",
      price: product.price ?? "",
      quantity: product.quantity ?? "",
      description: product.description || "",
    });
  };

  // Update product
  const handleUpdate = async (event) => {
    event.preventDefault();

    if (!editForm.name.trim() || !editForm.sku.trim()) {
      setActionError("Product name and SKU are required.");
      return;
    }

    try {
      setSaving(true);
      setActionError("");

      const productId = editingProduct._id || editingProduct.id;

      await updateProduct(productId, {
        ...editForm,
        price: Number(editForm.price),
        quantity: Number(editForm.quantity),
      });

      setEditingProduct(null);
    } catch (error) {
      setActionError(
        error.message || "Could not update product."
      );
    } finally {
      setSaving(false);
    }
  };

  // Open delete confirmation
  const handleDelete = (product) => {
    setActionError("");
    setProductToDelete(product);
  };

  // Confirm deletion
  const confirmDelete = async () => {
    if (!productToDelete || deleting) return;

    try {
      setDeleting(true);
      setActionError("");

      const productId =
        productToDelete._id || productToDelete.id;

      await deleteProduct(productId);

      setProductToDelete(null);
    } catch (error) {
      setActionError(
        error.message || "Could not delete product."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <section className="table-panel">
        <div className="panel-heading">
          <div>
            <h2>Products Inventory</h2>
            <p>Manage and monitor your inventory</p>
          </div>
        </div>

        {actionError && (
          <p className="error-message">{actionError}</p>
        )}

        <div className="table-toolbar">
          <div className="inventory-filters">
            <div className="search-box">
              <Search size={17} />

              <input
                type="text"
                placeholder="Search name, SKU or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="category-filter"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value)
              }
            >
              <option value="All">All Categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={onAddClick}
          >
            <Plus size={17} />
            Add Product
          </button>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>PRODUCT NAME</th>
                <th>SKU</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>QUANTITY</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => {
                const status = getStatus(product.quantity);

                return (
                  <tr key={product._id || product.id}>
                    <td>
                      <strong>{product.name}</strong>
                    </td>

                    <td>{product.sku}</td>
                    <td>{product.category}</td>

                    <td>
                      ₦{Number(product.price || 0).toLocaleString()}
                    </td>

                    <td>{product.quantity}</td>

                    <td>
                      <span
                        className={`status ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </td>

                    <td>
                      <div className="product-actions">
                        <button
                          type="button"
                          className="icon-button edit-action"
                          onClick={() => startEditing(product)}
                          aria-label={`Edit ${product.name}`}
                          title="Edit product"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="icon-button delete-action"
                          onClick={() => handleDelete(product)}
                          aria-label={`Delete ${product.name}`}
                          title="Delete product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-products">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </section>

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div
          className="modal-overlay"
          onClick={() => !saving && setEditingProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <h2>Edit Product</h2>
                <p>Update your product information</p>
              </div>

              <button
                type="button"
                className="icon-button"
                disabled={saving}
                onClick={() => setEditingProduct(null)}
                aria-label="Close edit form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdate}>
              <label>Product Name</label>
              <input
                required
                value={editForm.name}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    name: e.target.value,
                  })
                }
              />

              <label>SKU</label>
              <input
                required
                value={editForm.sku}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    sku: e.target.value,
                  })
                }
              />

              <label>Category</label>
              <input
                required
                value={editForm.category}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    category: e.target.value,
                  })
                }
              />

              <div className="edit-form-row">
                <div>
                  <label>Price (₦)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        price: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <label>Quantity</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={editForm.quantity}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        quantity: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <label>Description</label>
              <textarea
                value={editForm.description}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    description: e.target.value,
                  })
                }
              />

              {actionError && (
                <p className="error-message">{actionError}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  disabled={saving}
                  onClick={() => setEditingProduct(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {productToDelete && (
        <div
          className="delete-modal-overlay"
          onClick={() => {
            if (!deleting) setProductToDelete(null);
          }}
        >
          <div
            className="delete-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="delete-modal-icon">!</div>

            <h2>Delete Product?</h2>

            <p>
              Are you sure you want to delete{" "}
              <strong>{productToDelete.name}</strong>?
              {" "}This action cannot be undone.
            </p>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="cancel-delete-btn"
                disabled={deleting}
                onClick={() => setProductToDelete(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-delete-btn"
                disabled={deleting}
                onClick={confirmDelete}
              >
                {deleting ? "Deleting..." : "Delete Product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
