import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { Search, Filter, Package } from "lucide-react";

const Materials: React.FC = () => {
  const { materials } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(materials.map((m) => m.category));
    return ["all", ...Array.from(cats)];
  }, [materials]);

  // Filter materials
  const filteredMaterials = useMemo(() => {
    return materials.filter((material) => {
      const matchesSearch =
        material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        material.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || material.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [materials, searchTerm, selectedCategory]);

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
            Building Materials Catalog
          </h1>
          <p
            style={{
              color: "var(--color-secondary)",
              fontSize: "1.1rem",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Browse our comprehensive collection of quality construction
            materials
          </p>
        </div>

        {/* Search and Filter */}
        <div
          style={{
            marginBottom: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {/* Search Bar */}
          <div style={{ position: "relative" }}>
            <Search
              size={20}
              style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--color-accent)",
              }}
            />
            <input
              type="text"
              placeholder="Search materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "0.875rem 1rem 0.875rem 3rem",
                fontSize: "1rem",
                border: "2px solid var(--color-border)",
                borderRadius: "0.5rem",
                outline: "none",
                transition: "border-color 0.3s ease",
              }}
            />
          </div>

          {/* Category Filter */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <Filter size={20} color="var(--color-accent)" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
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
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "all" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <p
          style={{
            marginBottom: "1.5rem",
            color: "var(--color-secondary)",
            fontWeight: "500",
          }}
        >
          Showing {filteredMaterials.length} material
          {filteredMaterials.length !== 1 ? "s" : ""}
        </p>

        {/* Materials Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {filteredMaterials.map((material) => (
            <div
              key={material.id}
              className="card"
              style={{
                backgroundColor: "white",
                borderRadius: "1rem",
                padding: "1.5rem",
                boxShadow: "0 4px 6px rgba(3, 18, 47, 0.1)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                cursor: "pointer",
              }}
            >
              {/* Material Icon */}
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
                <Package size={32} color="var(--color-highlight)" />
              </div>

              {/* Material Details */}
              <h3
                style={{
                  color: "var(--color-primary)",
                  fontSize: "1.25rem",
                  marginBottom: "0.5rem",
                }}
              >
                {material.name}
              </h3>

              <div
                style={{
                  display: "inline-block",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "1rem",
                  backgroundColor: "var(--color-light)",
                  color: "var(--color-accent)",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  marginBottom: "1rem",
                }}
              >
                {material.category}
              </div>

              <p
                style={{
                  color: "var(--color-secondary)",
                  fontSize: "0.95rem",
                  lineHeight: "1.6",
                  marginBottom: "1rem",
                }}
              >
                {material.description}
              </p>

              <div
                style={{
                  padding: "0.75rem",
                  backgroundColor: "var(--color-light)",
                  borderRadius: "0.5rem",
                  marginBottom: "1rem",
                }}
              >
                <p
                  style={{
                    color: "var(--color-accent)",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                  }}
                >
                  Unit: {material.unit}
                </p>
              </div>

              {/* Specifications */}
              {material.specifications &&
                material.specifications.length > 0 && (
                  <div>
                    <h4
                      style={{
                        color: "var(--color-primary)",
                        fontSize: "0.95rem",
                        marginBottom: "0.5rem",
                        fontWeight: "600",
                      }}
                    >
                      Specifications:
                    </h4>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: "1.25rem",
                        color: "var(--color-secondary)",
                        fontSize: "0.875rem",
                      }}
                    >
                      {material.specifications.map((spec, index) => (
                        <li key={index} style={{ marginBottom: "0.25rem" }}>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredMaterials.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "3rem",
              color: "var(--color-secondary)",
            }}
          >
            <Package
              size={64}
              color="var(--color-tertiary)"
              style={{ marginBottom: "1rem" }}
            />
            <h3 style={{ marginBottom: "0.5rem" }}>No materials found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Materials;
