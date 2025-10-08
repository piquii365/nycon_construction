import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { BookOpen, Search, ChevronDown, ChevronUp } from "lucide-react";

const Consultation: React.FC = () => {
  const { consultationTopics } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(consultationTopics.map((t) => t.category));
    return ["all", ...Array.from(cats)];
  }, [consultationTopics]);

  // Filter topics
  const filteredTopics = useMemo(() => {
    return consultationTopics.filter((topic) => {
      const matchesSearch =
        topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.tags.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        );
      const matchesCategory =
        selectedCategory === "all" || topic.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [consultationTopics, searchTerm, selectedCategory]);

  const toggleTopic = (topicId: string) => {
    setExpandedTopics((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(topicId)) {
        newSet.delete(topicId);
      } else {
        newSet.add(topicId);
      }
      return newSet;
    });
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
            Construction Consultation
          </h1>
          <p
            style={{
              color: "var(--color-secondary)",
              fontSize: "1.1rem",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            Expert guidance and best practices for your construction projects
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
              placeholder="Search topics, keywords..."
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
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: "2rem",
                  border:
                    selectedCategory === cat
                      ? "none"
                      : "2px solid var(--color-border)",
                  backgroundColor:
                    selectedCategory === cat
                      ? "var(--color-highlight)"
                      : "white",
                  color:
                    selectedCategory === cat ? "white" : "var(--color-primary)",
                  fontWeight: selectedCategory === cat ? "600" : "500",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                {cat === "all" ? "All Topics" : cat}
              </button>
            ))}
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
          {filteredTopics.length} topic{filteredTopics.length !== 1 ? "s" : ""}{" "}
          found
        </p>

        {/* Topics List */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {filteredTopics.map((topic) => {
            const isExpanded = expandedTopics.has(topic.id);
            return (
              <div
                key={topic.id}
                className="card"
                style={{
                  backgroundColor: "white",
                  borderRadius: "1rem",
                  padding: "1.5rem",
                  boxShadow: isExpanded
                    ? "0 8px 24px rgba(3, 18, 47, 0.15)"
                    : "0 4px 6px rgba(3, 18, 47, 0.1)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onClick={() => toggleTopic(topic.id)}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    gap: "1rem",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    {/* Category Badge */}
                    <div
                      style={{
                        display: "inline-block",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "1rem",
                        backgroundColor: "var(--color-light)",
                        color: "var(--color-accent)",
                        fontSize: "0.875rem",
                        fontWeight: "600",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {topic.category}
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        color: "var(--color-primary)",
                        fontSize: "1.35rem",
                        marginBottom: "0.75rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <BookOpen size={24} color="var(--color-highlight)" />
                      {topic.title}
                    </h3>

                    {/* Tags */}
                    <div
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        flexWrap: "wrap",
                        marginBottom: isExpanded ? "1rem" : "0",
                      }}
                    >
                      {topic.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            padding: "0.25rem 0.625rem",
                            borderRadius: "0.375rem",
                            backgroundColor: "var(--color-background)",
                            color: "var(--color-secondary)",
                            fontSize: "0.8rem",
                            fontWeight: "500",
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Content (when expanded) */}
                    {isExpanded && (
                      <div
                        style={{
                          marginTop: "1.5rem",
                          padding: "1.5rem",
                          backgroundColor: "var(--color-background)",
                          borderRadius: "0.75rem",
                          lineHeight: "1.8",
                        }}
                      >
                        {topic.content.split("\n\n").map((paragraph, index) => {
                          // Check if paragraph is a heading (starts with **)
                          if (paragraph.trim().startsWith("**")) {
                            const headingMatch =
                              paragraph.match(/\*\*(.+?)\*\*/);
                            if (headingMatch) {
                              const heading = headingMatch[1];
                              const rest = paragraph
                                .replace(/\*\*(.+?)\*\*/, "")
                                .trim();
                              return (
                                <div
                                  key={index}
                                  style={{ marginBottom: "1rem" }}
                                >
                                  <h4
                                    style={{
                                      color: "var(--color-primary)",
                                      fontSize: "1.1rem",
                                      fontWeight: "700",
                                      marginBottom: "0.5rem",
                                    }}
                                  >
                                    {heading}
                                  </h4>
                                  {rest && (
                                    <p
                                      style={{
                                        color: "var(--color-secondary)",
                                        marginBottom: "0.75rem",
                                      }}
                                    >
                                      {rest}
                                    </p>
                                  )}
                                </div>
                              );
                            }
                          }

                          // Regular paragraph
                          if (
                            paragraph.trim() &&
                            !paragraph.trim().startsWith("-") &&
                            !paragraph.trim().match(/^\d+\./)
                          ) {
                            return (
                              <p
                                key={index}
                                style={{
                                  color: "var(--color-secondary)",
                                  marginBottom: "1rem",
                                }}
                              >
                                {paragraph
                                  .split(/(\*\*.*?\*\*)/)
                                  .map((part, i) => {
                                    if (
                                      part.startsWith("**") &&
                                      part.endsWith("**")
                                    ) {
                                      return (
                                        <strong
                                          key={i}
                                          style={{
                                            color: "var(--color-primary)",
                                          }}
                                        >
                                          {part.slice(2, -2)}
                                        </strong>
                                      );
                                    }
                                    return part;
                                  })}
                              </p>
                            );
                          }

                          // List items
                          if (
                            paragraph.includes("\n-") ||
                            paragraph.includes("\n1.")
                          ) {
                            const lines = paragraph
                              .split("\n")
                              .filter((line) => line.trim());
                            const isOrdered = lines[0].match(/^\d+\./);

                            return (
                              <div key={index} style={{ marginBottom: "1rem" }}>
                                {lines[0] && !lines[0].match(/^[-\d]/) && (
                                  <p
                                    style={{
                                      color: "var(--color-secondary)",
                                      marginBottom: "0.5rem",
                                      fontWeight: "600",
                                    }}
                                  >
                                    {lines[0]}
                                  </p>
                                )}
                                {isOrdered ? (
                                  <ol
                                    style={{
                                      marginLeft: "1.5rem",
                                      color: "var(--color-secondary)",
                                    }}
                                  >
                                    {lines
                                      .slice(lines[0].match(/^[-\d]/) ? 0 : 1)
                                      .map((line, i) => {
                                        const cleanLine = line
                                          .replace(/^\d+\.\s*/, "")
                                          .trim();
                                        if (!cleanLine) return null;
                                        return (
                                          <li
                                            key={i}
                                            style={{ marginBottom: "0.375rem" }}
                                          >
                                            {cleanLine
                                              .split(/(\*\*.*?\*\*)/)
                                              .map((part, j) => {
                                                if (
                                                  part.startsWith("**") &&
                                                  part.endsWith("**")
                                                ) {
                                                  return (
                                                    <strong
                                                      key={j}
                                                      style={{
                                                        color:
                                                          "var(--color-primary)",
                                                      }}
                                                    >
                                                      {part.slice(2, -2)}
                                                    </strong>
                                                  );
                                                }
                                                return part;
                                              })}
                                          </li>
                                        );
                                      })}
                                  </ol>
                                ) : (
                                  <ul
                                    style={{
                                      marginLeft: "1.5rem",
                                      color: "var(--color-secondary)",
                                    }}
                                  >
                                    {lines
                                      .slice(lines[0].match(/^[-\d]/) ? 0 : 1)
                                      .map((line, i) => {
                                        const cleanLine = line
                                          .replace(/^-\s*/, "")
                                          .trim();
                                        if (!cleanLine) return null;
                                        return (
                                          <li
                                            key={i}
                                            style={{ marginBottom: "0.375rem" }}
                                          >
                                            {cleanLine
                                              .split(/(\*\*.*?\*\*)/)
                                              .map((part, j) => {
                                                if (
                                                  part.startsWith("**") &&
                                                  part.endsWith("**")
                                                ) {
                                                  return (
                                                    <strong
                                                      key={j}
                                                      style={{
                                                        color:
                                                          "var(--color-primary)",
                                                      }}
                                                    >
                                                      {part.slice(2, -2)}
                                                    </strong>
                                                  );
                                                }
                                                return part;
                                              })}
                                          </li>
                                        );
                                      })}
                                  </ul>
                                )}
                              </div>
                            );
                          }

                          return null;
                        })}
                      </div>
                    )}
                  </div>

                  {/* Expand/Collapse Icon */}
                  <div
                    style={{
                      padding: "0.5rem",
                      backgroundColor: "var(--color-light)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {isExpanded ? (
                      <ChevronUp size={24} color="var(--color-highlight)" />
                    ) : (
                      <ChevronDown size={24} color="var(--color-highlight)" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredTopics.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "3rem",
              backgroundColor: "var(--color-light)",
              borderRadius: "1rem",
            }}
          >
            <BookOpen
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
              No topics found
            </h3>
            <p style={{ color: "var(--color-secondary)" }}>
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Consultation;
