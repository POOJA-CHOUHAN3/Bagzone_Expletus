import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  fetchInventories,
  deleteInventory,
  adjustStock,
} from "../../api/inventoryApi";

export default function InventoryList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function load() {
    setLoading(true);
    try {
      const params = { page, limit, search: q };
      const res = await fetchInventories(params);
      // when service returns { items, total, page, limit }
      if (res.data.items) {
        setItems(res.data.items);
        setTotal(res.data.total || 0);
      } else {
        // fallback if list returns array
        setItems(res.data || []);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load inventory");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [page]);

  const onSearch = (e) => {
    e.preventDefault();
    setPage(1);
    load();
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this inventory item?")) return;
    try {
      await deleteInventory(id);
      alert("Deleted");
      load();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const onQuickAdjust = async (id) => {
    const val = prompt("Enter amount to add/subtract (e.g. 5 or -2):");
    if (!val) return;
    const amount = Number(val);
    if (Number.isNaN(amount)) return alert("Invalid number");
    try {
      // fetch current item, calculate new totalStock
      const item = items.find((it) => it._id === id);
      const newTotal = (item.totalStock || 0) + amount;
      if (newTotal < 0) return alert("Resulting stock would be negative");
      await adjustStock(id, { totalStock: newTotal, reservedStock: item.reservedStock || 0 });
      alert("Stock updated");
      load();
    } catch (err) {
      console.error(err);
      alert("Adjust failed");
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Inventory</h2>

      <div style={{ marginBottom: 12, display: "flex", gap: 8 }}>
        <form onSubmit={onSearch} style={{ display: "flex", gap: 8 }}>
          <input
            placeholder="Search SKU / Brand / Category"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{ padding: 8, width: 320 }}
          />
          <button type="submit">Search</button>
        </form>

        <button onClick={() => navigate("/inventory/new")}>Add Inventory</button>
        <button onClick={() => setPage(1)}>Refresh</button>
      </div>

      {loading ? (
        <div>Loading…</div>
      ) : (
        <>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
                <th>SKU</th>
                <th>Product</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Total</th>
                <th>Reserved</th>
                <th>Available</th>
                <th>MRP</th>
                <th>Price</th>
                <th>Warehouse</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it._id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                  <td>{it.skuId?.code || "-"}</td>
                  <td>{it.productId?.name || "-"}</td>
                  <td>{it.brand?.name || "-"}</td>
                  <td>{it.category?.name || "-"}</td>
                  <td>{it.totalStock}</td>
                  <td>{it.reservedStock}</td>
                  <td>{it.availableStock}</td>
                  <td>{it.pricing?.mrp}</td>
                  <td>{it.pricing?.sellingPrice}</td>
                  <td>{it.warehouseLocation || "-"}</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <Link to={`/inventory/${it._id}`}>View</Link>{" | "}
                    <Link to={`/inventory/${it._id}/edit`}>Edit</Link>{" | "}
                    <button onClick={() => onQuickAdjust(it._id)} style={{ marginLeft: 6 }}>
                      Adjust
                    </button>{" | "}
                    <button onClick={() => onDelete(it._id)} style={{ marginLeft: 6 }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 12, display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
              Prev
            </button>
            <span>Page {page}</span>
            <button onClick={() => setPage((p) => p + 1)} disabled={items.length < limit}>
              Next
            </button>
            <div style={{ marginLeft: "auto" }}>
              <strong>Total:</strong> {total}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
