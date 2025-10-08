import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  Store,
  MapPin,
  Phone,
  Mail,
  Star,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";

const Shops: React.FC = () => {
  const { shops, materials } = useApp();
  const [selectedShop, setSelectedShop] = useState<string | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");

  // Get unique materials from all shops
  const availableMaterials = useMemo(() => {
    const materialSet = new Set<string>();
    shops.forEach((shop) => {
      shop.materials.forEach((m) => materialSet.add(m.materialId));
    });
    return Array.from(materialSet);
  }, [shops]);

  // Get price comparison for a material across shops
  const getPriceComparison = (materialId: string) => {
    const prices = shops
      .map((shop) => {
        const material = shop.materials.find(
          (m) => m.materialId === materialId
        );
        return material
          ? { shopId: shop.id, shopName: shop.name, price: material.price }
          : null;
      })
      .filter(Boolean) as { shopId: string; shopName: string; price: number }[];

    if (prices.length === 0) return null;

    const sortedPrices = prices.sort((a, b) => a.price - b.price);
    return {
      lowest: sortedPrices[0],
      highest: sortedPrices[sortedPrices.length - 1],
      all: sortedPrices,
    };
  };

  const getAvailabilityIcon = (availability: string) => {
    switch (availability) {
      case "in-stock":
        return <TrendingUp size={16} color="green" />;
      case "low-stock":
        return <Minus size={16} color="orange" />;
      case "out-of-stock":
        return <TrendingDown size={16} color="red" />;
      default:
        return null;
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "in-stock":
        return "#22c55e";
      case "low-stock":
        return "#f97316";
      case "out-of-stock":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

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
            Building Material Shops
          </h1>
          <p
            style={{
              color: "var(--color-secondary)",
              fontSize: "1.1rem",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Compare prices and find the best deals from trusted suppliers
          </p>
        </div>

        {/* Material Filter for Price Comparison */}
        {selectedMaterial !== "all" && (
          <div
            style={{
              backgroundColor: "var(--color-light)",
              padding: "1.5rem",
              borderRadius: "1rem",
              marginBottom: "2rem",
            }}
          >
            <h3
              style={{
                color: "var(--color-primary)",
                marginBottom: "1rem",
              }}
            >
              Price Comparison:{" "}
              {materials.find((m) => m.id === selectedMaterial)?.name}
            </h3>
            {(() => {
              const comparison = getPriceComparison(selectedMaterial);
              return comparison ? (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "1rem",
                  }}
                >
                  {comparison.all.map((item) => (
                    <div
                      key={item.shopId}
                      style={{
                        padding: "1rem",
                        backgroundColor: "white",
                        borderRadius: "0.5rem",
                        border:
                          item.shopId === comparison.lowest.shopId
                            ? "2px solid var(--color-highlight)"
                            : "1px solid #e5e7eb",
                      }}
                    >
                      <p
                        style={{
                          fontWeight: "600",
                          color: "var(--color-primary)",
                          marginBottom: "0.5rem",
                        }}
                      >
                        {item.shopName}
                      </p>
                      <p
                        style={{
                          fontSize: "1.5rem",
                          color: "var(--color-highlight)",
                          fontWeight: "700",
                        }}
                      >
                        ${item.price.toFixed(2)}
                      </p>
                      {item.shopId === comparison.lowest.shopId && (
                        <p
                          style={{
                            fontSize: "0.875rem",
                            color: "green",
                            fontWeight: "600",
                            marginTop: "0.5rem",
                          }}
                        >
                          Best Price!
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p>No price data available</p>
              );
            })()}
          </div>
        )}

        {/* Material Filter */}
        <div style={{ marginBottom: "2rem" }}>
          <label
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "600",
              color: "var(--color-primary)",
            }}
          >
            Filter by Material:
          </label>
          <select
            value={selectedMaterial}
            onChange={(e) => setSelectedMaterial(e.target.value)}
            style={{
              padding: "0.75rem 1rem",
              fontSize: "1rem",
              border: "2px solid var(--color-border)",
              borderRadius: "0.5rem",
              backgroundColor: "white",
              color: "var(--color-primary)",
              cursor: "pointer",
              outline: "none",
              minWidth: "250px",
            }}
          >
            <option value="all">All Materials</option>
            {availableMaterials.map((matId) => {
              const material = materials.find((m) => m.id === matId);
              return material ? (
                <option key={matId} value={matId}>
                  {material.name}
                </option>
              ) : null;
            })}
          </select>
        </div>

        {/* Shops Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
            gap: "2rem",
          }}
        >
          {shops.map((shop) => {
            // Filter materials if a specific material is selected
            const displayMaterials =
              selectedMaterial === "all"
                ? shop.materials
                : shop.materials.filter(
                    (m) => m.materialId === selectedMaterial
                  );

            if (selectedMaterial !== "all" && displayMaterials.length === 0) {
              return null;
            }

            return (
              <div
                key={shop.id}
                className="card"
                style={{
                  backgroundColor: "white",
                  borderRadius: "1rem",
                  padding: "1.5rem",
                  boxShadow:
                    selectedShop === shop.id
                      ? "0 8px 24px rgba(241, 145, 109, 0.3)"
                      : "0 4px 6px rgba(3, 18, 47, 0.1)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  border:
                    selectedShop === shop.id
                      ? "2px solid var(--color-highlight)"
                      : "none",
                }}
                onClick={() =>
                  setSelectedShop(selectedShop === shop.id ? null : shop.id)
                }
              >
                {/* Shop Header */}
                <div style={{ marginBottom: "1rem" }}>
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "0.75rem",
                      backgroundColor: "var(--color-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1rem",
                    }}
                  >
                    <Store size={32} color="var(--color-highlight)" />
                  </div>

                  <h3
                    style={{
                      color: "var(--color-primary)",
                      fontSize: "1.5rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {shop.name}
                  </h3>

                  {/* Rating */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <Star
                      size={20}
                      fill="var(--color-highlight)"
                      color="var(--color-highlight)"
                    />
                    <span
                      style={{
                        fontWeight: "600",
                        color: "var(--color-accent)",
                        fontSize: "1.1rem",
                      }}
                    >
                      {shop.rating}
                    </span>
                  </div>
                </div>

                {/* Contact Info */}
                <div style={{ marginBottom: "1.5rem" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "start",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                      color: "var(--color-secondary)",
                      fontSize: "0.95rem",
                    }}
                  >
                    <MapPin
                      size={18}
                      style={{ marginTop: "2px", flexShrink: 0 }}
                    />
                    <span>{shop.location}</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                      color: "var(--color-secondary)",
                      fontSize: "0.95rem",
                    }}
                  >
                    <Phone size={18} />
                    <span>{shop.contact}</span>
                  </div>
                  {shop.email && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        color: "var(--color-secondary)",
                        fontSize: "0.95rem",
                      }}
                    >
                      <Mail size={18} />
                      <span>{shop.email}</span>
                    </div>
                  )}
                </div>

                {/* Materials Available */}
                <div>
                  <h4
                    style={{
                      color: "var(--color-primary)",
                      fontSize: "1rem",
                      marginBottom: "0.75rem",
                      fontWeight: "600",
                    }}
                  >
                    Available Materials ({displayMaterials.length})
                  </h4>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                    }}
                  >
                    {displayMaterials
                      .slice(0, selectedShop === shop.id ? undefined : 3)
                      .map((material) => (
                        <div
                          key={material.materialId}
                          style={{
                            padding: "0.75rem",
                            backgroundColor: "var(--color-light)",
                            borderRadius: "0.5rem",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <div style={{ flex: 1 }}>
                            <p
                              style={{
                                fontWeight: "600",
                                color: "var(--color-primary)",
                                fontSize: "0.95rem",
                                marginBottom: "0.25rem",
                              }}
                            >
                              {material.materialName}
                            </p>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                              }}
                            >
                              {getAvailabilityIcon(material.availability)}
                              <span
                                style={{
                                  fontSize: "0.85rem",
                                  color: getAvailabilityColor(
                                    material.availability
                                  ),
                                  fontWeight: "500",
                                  textTransform: "capitalize",
                                }}
                              >
                                {material.availability.replace("-", " ")}
                              </span>
                            </div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <p
                              style={{
                                fontSize: "1.25rem",
                                fontWeight: "700",
                                color: "var(--color-highlight)",
                              }}
                            >
                              ${material.price.toFixed(2)}
                            </p>
                            <p
                              style={{
                                fontSize: "0.75rem",
                                color: "var(--color-accent)",
                              }}
                            >
                              per unit
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>

                  {displayMaterials.length > 3 && selectedShop !== shop.id && (
                    <p
                      style={{
                        marginTop: "0.75rem",
                        textAlign: "center",
                        color: "var(--color-highlight)",
                        fontSize: "0.9rem",
                        fontWeight: "600",
                      }}
                    >
                      Click to see {displayMaterials.length - 3} more materials
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {selectedMaterial !== "all" &&
          shops.every(
            (shop) =>
              shop.materials.filter((m) => m.materialId === selectedMaterial)
                .length === 0
          ) && (
            <div
              style={{
                textAlign: "center",
                padding: "3rem",
                color: "var(--color-secondary)",
              }}
            >
              <Store
                size={64}
                color="var(--color-tertiary)"
                style={{ marginBottom: "1rem" }}
              />
              <h3 style={{ marginBottom: "0.5rem" }}>No shops found</h3>
              <p>No shops carry the selected material</p>
            </div>
          )}
      </div>
    </div>
  );
};

export default Shops;
