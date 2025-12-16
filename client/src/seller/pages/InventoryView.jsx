import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchInventoryById } from "../../api/inventoryApi";

export default function InventoryView() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [id]);

  async function load() {
    try {
      const res = await fetchInventoryById(id);
      setItem(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load");
    }
  }

  if (!item) return <div style={{ padding: 16 }}>Loading…</div>;

  return (
    <div style={{ padding: 16 }}>
      <button onClick={() => navigate(-1)}>Back</button>
      <h2>{item.productId?.name || item.skuId?.code}</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 900 }}>
        <div>
          <h4>Stock</h4>
          <p>Total: {item.totalStock}</p>
          <p>Reserved: {item.reservedStock}</p>
          <p>Available: {item.availableStock}</p>
          <p>Low threshold: {item.lowStockThreshold}</p>
        </div>

        <div>
          <h4>Pricing</h4>
          <p>MRP: {item.pricing?.mrp}</p>
          <p>Selling: {item.pricing?.sellingPrice}</p>
          <p>Discount: {item.pricing?.discountPercent}%</p>
        </div>

        <div>
          <h4>SKU</h4>
          <p>Code: {item.skuId?.code}</p>
          <pre>{JSON.stringify(item.skuId?.variant || {}, null, 2)}</pre>
        </div>

        <div>
          <h4>Logistics</h4>
          <p>Warehouse: {item.warehouseLocation}</p>
          <p>Weight: {item.weight} kg</p>
          <p>Dimensions: {item.dimensions?.length} x {item.dimensions?.width} x {item.dimensions?.height}</p>
          <p>Batch: {item.batchNumber}</p>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <Link to={`/inventory/${id}/edit`}>Edit</Link>
      </div>
    </div>
  );
}
