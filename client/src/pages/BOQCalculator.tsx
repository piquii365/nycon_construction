import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Calculator,
  Plus,
  Trash2,
  Download,
  Upload,
  DollarSign,
} from "lucide-react";
import type { BOQItem } from "../context/AppContext";

const BOQCalculator: React.FC = () => {
  const {
    materials,
    shops,
    boqItems,
    addBOQItem,
    removeBOQItem,
    updateBOQItem,
    clearBOQ,
    calculateTotalCost,
  } = useApp();
  const [selectedMaterial, setSelectedMaterial] = useState<string>("");
  const [quantity, setQuantity] = useState<string>("");
  const [selectedShopForCost, setSelectedShopForCost] = useState<string>("");

  const handleAddItem = () => {
    if (!selectedMaterial || !quantity || parseFloat(quantity) <= 0) {
      alert("Please select a material and enter a valid quantity");
      return;
    }

    const material = materials.find((m) => m.id === selectedMaterial);
    if (!material) return;

    // Calculate average price from all shops
    let avgPrice = 0;
    const pricesFound: number[] = [];
    shops.forEach((shop) => {
      const shopMaterial = shop.materials.find(
        (m) => m.materialId === selectedMaterial
      );
      if (shopMaterial) {
        pricesFound.push(shopMaterial.price);
      }
    });
    if (pricesFound.length > 0) {
      avgPrice = pricesFound.reduce((a, b) => a + b, 0) / pricesFound.length;
    }

    const newItem: BOQItem = {
      id: `boq_${Date.now()}`,
      materialId: material.id,
      materialName: material.name,
      quantity: parseFloat(quantity),
      unit: material.unit,
      estimatedPrice: avgPrice,
    };

    addBOQItem(newItem);
    setSelectedMaterial("");
    setQuantity("");
  };

  const handleExportBOQ = () => {
    const csvContent = [
      ["Material", "Quantity", "Unit", "Estimated Unit Price", "Total Price"],
      ...boqItems.map((item) => [
        item.materialName,
        item.quantity.toString(),
        item.unit,
        item.estimatedPrice?.toFixed(2) || "0.00",
        ((item.estimatedPrice || 0) * item.quantity).toFixed(2),
      ]),
      [],
      ["Total Estimated Cost", "", "", "", calculateTotalCost().toFixed(2)],
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `BOQ_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const totalCost = selectedShopForCost
    ? calculateTotalCost(selectedShopForCost)
    : calculateTotalCost();

  return (
    <div
      style={{ minHeight: "100vh", paddingTop: "2rem", paddingBottom: "3rem" }}
    >
      <div
        className="container"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem" }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h1
            style={{
              color: "var(--color-primary)",
              fontSize: "2.5rem",
              marginBottom: "1rem",
            }}
          >
            BOQ Calculator
          </h1>
          <p
            style={{
              color: "var(--color-secondary)",
              fontSize: "1.1rem",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            Build your Bill of Quantities and get accurate cost estimates from
            different suppliers
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2rem",
          }}
        >
          {/* Add Item Form */}
          <div
            className="card"
            style={{
              backgroundColor: "white",
              padding: "2rem",
              borderRadius: "1rem",
            }}
          >
            <h2
              style={{
                color: "var(--color-primary)",
                fontSize: "1.5rem",
                marginBottom: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <Calculator size={28} color="var(--color-highlight)" />
              Add Materials to BOQ
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "1rem",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "600",
                    color: "var(--color-primary)",
                  }}
                >
                  Select Material:
                </label>
                <select
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    fontSize: "1rem",
                    border: "2px solid var(--color-border)",
                    borderRadius: "0.5rem",
                    backgroundColor: "white",
                    color: "var(--color-primary)",
                    cursor: "pointer",
                    outline: "none",
                  }}
                >
                  <option value="">Choose a material...</option>
                  {materials.map((material) => (
                    <option key={material.id} value={material.id}>
                      {material.name} ({material.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "600",
                    color: "var(--color-primary)",
                  }}
                >
                  Quantity:
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  min="0"
                  step="0.01"
                  placeholder="Enter quantity"
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    fontSize: "1rem",
                    border: "2px solid var(--color-border)",
                    borderRadius: "0.5rem",
                    outline: "none",
                  }}
                />
              </div>

              <button
                onClick={handleAddItem}
                className="btn-primary"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  width: "100%",
                }}
              >
                <Plus size={20} />
                Add to BOQ
              </button>
            </div>
          </div>

          {/* BOQ Items List */}
          {boqItems.length > 0 && (
            <div
              className="card"
              style={{
                backgroundColor: "white",
                padding: "2rem",
                borderRadius: "1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1.5rem",
                  flexWrap: "wrap",
                  gap: "1rem",
                }}
              >
                <h2
                  style={{
                    color: "var(--color-primary)",
                    fontSize: "1.5rem",
                    margin: 0,
                  }}
                >
                  Your BOQ ({boqItems.length} items)
                </h2>
                <div
                  style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
                >
                  <button
                    onClick={handleExportBOQ}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.625rem 1.25rem",
                      backgroundColor: "var(--color-secondary)",
                      color: "white",
                      border: "none",
                      borderRadius: "0.5rem",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    <Download size={18} />
                    Export CSV
                  </button>
                  <button
                    onClick={clearBOQ}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.625rem 1.25rem",
                      backgroundColor: "#ef4444",
                      color: "white",
                      border: "none",
                      borderRadius: "0.5rem",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    <Trash2 size={18} />
                    Clear All
                  </button>
                </div>
              </div>

              {/* BOQ Table */}
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--color-light)",
                        borderBottom: "2px solid var(--color-border)",
                      }}
                    >
                      <th
                        style={{
                          padding: "0.75rem",
                          textAlign: "left",
                          color: "var(--color-primary)",
                          fontWeight: "600",
                        }}
                      >
                        Material
                      </th>
                      <th
                        style={{
                          padding: "0.75rem",
                          textAlign: "center",
                          color: "var(--color-primary)",
                          fontWeight: "600",
                        }}
                      >
                        Quantity
                      </th>
                      <th
                        style={{
                          padding: "0.75rem",
                          textAlign: "center",
                          color: "var(--color-primary)",
                          fontWeight: "600",
                        }}
                      >
                        Unit
                      </th>
                      <th
                        style={{
                          padding: "0.75rem",
                          textAlign: "right",
                          color: "var(--color-primary)",
                          fontWeight: "600",
                        }}
                      >
                        Est. Price
                      </th>
                      <th
                        style={{
                          padding: "0.75rem",
                          textAlign: "right",
                          color: "var(--color-primary)",
                          fontWeight: "600",
                        }}
                      >
                        Total
                      </th>
                      <th
                        style={{
                          padding: "0.75rem",
                          textAlign: "center",
                          color: "var(--color-primary)",
                          fontWeight: "600",
                        }}
                      >
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {boqItems.map((item) => (
                      <tr
                        key={item.id}
                        style={{
                          borderBottom: "1px solid #e5e7eb",
                        }}
                      >
                        <td
                          style={{
                            padding: "1rem 0.75rem",
                            color: "var(--color-primary)",
                            fontWeight: "500",
                          }}
                        >
                          {item.materialName}
                        </td>
                        <td
                          style={{
                            padding: "1rem 0.75rem",
                            textAlign: "center",
                            color: "var(--color-secondary)",
                          }}
                        >
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) =>
                              updateBOQItem(item.id, {
                                quantity: parseFloat(e.target.value) || 0,
                              })
                            }
                            min="0"
                            step="0.01"
                            style={{
                              width: "80px",
                              padding: "0.375rem",
                              border: "1px solid var(--color-border)",
                              borderRadius: "0.25rem",
                              textAlign: "center",
                            }}
                          />
                        </td>
                        <td
                          style={{
                            padding: "1rem 0.75rem",
                            textAlign: "center",
                            color: "var(--color-secondary)",
                          }}
                        >
                          {item.unit}
                        </td>
                        <td
                          style={{
                            padding: "1rem 0.75rem",
                            textAlign: "right",
                            color: "var(--color-accent)",
                            fontWeight: "600",
                          }}
                        >
                          ${item.estimatedPrice?.toFixed(2) || "0.00"}
                        </td>
                        <td
                          style={{
                            padding: "1rem 0.75rem",
                            textAlign: "right",
                            color: "var(--color-highlight)",
                            fontWeight: "700",
                            fontSize: "1.05rem",
                          }}
                        >
                          $
                          {((item.estimatedPrice || 0) * item.quantity).toFixed(
                            2
                          )}
                        </td>
                        <td
                          style={{
                            padding: "1rem 0.75rem",
                            textAlign: "center",
                          }}
                        >
                          <button
                            onClick={() => removeBOQItem(item.id)}
                            style={{
                              padding: "0.375rem",
                              backgroundColor: "#fee2e2",
                              color: "#ef4444",
                              border: "none",
                              borderRadius: "0.375rem",
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Cost Summary */}
          {boqItems.length > 0 && (
            <div
              style={{
                backgroundColor: "var(--color-primary)",
                color: "white",
                padding: "2rem",
                borderRadius: "1rem",
              }}
            >
              <h2
                style={{
                  fontSize: "1.75rem",
                  marginBottom: "1.5rem",
                  color: "white",
                }}
              >
                Cost Summary
              </h2>

              <div style={{ marginBottom: "1.5rem" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "600",
                    color: "var(--color-light)",
                  }}
                >
                  Compare prices from:
                </label>
                <select
                  value={selectedShopForCost}
                  onChange={(e) => setSelectedShopForCost(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    fontSize: "1rem",
                    border: "2px solid var(--color-light)",
                    borderRadius: "0.5rem",
                    backgroundColor: "white",
                    color: "var(--color-primary)",
                    cursor: "pointer",
                    outline: "none",
                  }}
                >
                  <option value="">Average Price (All Shops)</option>
                  {shops.map((shop) => (
                    <option key={shop.id} value={shop.id}>
                      {shop.name}
                    </option>
                  ))}
                </select>
              </div>

              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    fontSize: "1rem",
                    marginBottom: "0.5rem",
                    color: "var(--color-light)",
                    opacity: "0.9",
                  }}
                >
                  {selectedShopForCost
                    ? `Total Cost at ${
                        shops.find((s) => s.id === selectedShopForCost)?.name
                      }`
                    : "Estimated Total Cost"}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                  }}
                >
                  <DollarSign size={36} color="var(--color-highlight)" />
                  <p
                    style={{
                      fontSize: "3rem",
                      fontWeight: "700",
                      color: "var(--color-highlight)",
                      margin: 0,
                    }}
                  >
                    {totalCost.toFixed(2)}
                  </p>
                </div>
              </div>

              {!selectedShopForCost && (
                <p
                  style={{
                    marginTop: "1rem",
                    fontSize: "0.9rem",
                    textAlign: "center",
                    color: "var(--color-light)",
                    opacity: "0.8",
                  }}
                >
                  Select a shop to see actual prices and availability
                </p>
              )}
            </div>
          )}

          {/* Empty State */}
          {boqItems.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "3rem",
                backgroundColor: "var(--color-light)",
                borderRadius: "1rem",
              }}
            >
              <Upload
                size={64}
                color="var(--color-tertiary)"
                style={{ marginBottom: "1rem" }}
              />
              <h3
                style={{
                  color: "var(--color-primary)",
                  marginBottom: "0.5rem",
                }}
              >
                No items in BOQ yet
              </h3>
              <p style={{ color: "var(--color-secondary)" }}>
                Add materials above to start building your Bill of Quantities
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BOQCalculator;
