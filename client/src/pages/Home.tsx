import React from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Store,
  Calculator,
  BookOpen,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const Home: React.FC = () => {
  const features = [
    {
      icon: <Package size={40} />,
      title: "Materials Catalog",
      description:
        "Browse our comprehensive database of quality construction materials with detailed specifications",
      link: "/materials",
      color: "var(--color-highlight)",
    },
    {
      icon: <Store size={40} />,
      title: "Shop Directory",
      description:
        "Find trusted suppliers, compare prices, and check real-time availability across multiple shops",
      link: "/shops",
      color: "var(--color-tertiary)",
    },
    {
      icon: <Calculator size={40} />,
      title: "BOQ Calculator",
      description:
        "Create accurate Bill of Quantities and get instant cost estimates from different suppliers",
      link: "/boq",
      color: "var(--color-accent)",
    },
    {
      icon: <BookOpen size={40} />,
      title: "Expert Consultation",
      description:
        "Access professional construction advice, best practices, and solutions to common building challenges",
      link: "/consultation",
      color: "var(--color-secondary)",
    },
  ];

  const benefits = [
    "Save time with centralized material information",
    "Make informed decisions with price comparisons",
    "Reduce costs through accurate quantity calculations",
    "Learn from expert construction knowledge",
    "Access real-time supplier availability",
    "Plan projects with confidence",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="fade-in"
        style={{
          background: `linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)`,
          color: "white",
          padding: "4rem 1rem",
          textAlign: "center",
        }}
      >
        <div
          className="container"
          style={{ maxWidth: "1200px", margin: "0 auto" }}
        >
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "800",
              marginBottom: "1.5rem",
              lineHeight: "1.2",
              color: "white",
            }}
          >
            Building Dreams,
            <br />
            <span style={{ color: "var(--color-highlight)" }}>
              One Material at a Time
            </span>
          </h1>
          <p
            style={{
              fontSize: "1.25rem",
              marginBottom: "2rem",
              maxWidth: "700px",
              margin: "0 auto 2rem",
              lineHeight: "1.6",
              opacity: "0.95",
            }}
          >
            Your complete construction companion for materials, pricing,
            calculations, and expert guidance
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/materials">
              <button
                className="btn-primary"
                style={{
                  fontSize: "1.1rem",
                  padding: "1rem 2rem",
                }}
              >
                Explore Materials
              </button>
            </Link>
            <Link to="/boq">
              <button
                style={{
                  backgroundColor: "transparent",
                  border: "2px solid white",
                  color: "white",
                  padding: "1rem 2rem",
                  borderRadius: "0.5rem",
                  fontWeight: "600",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Calculate BOQ
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        style={{
          padding: "4rem 1rem",
          backgroundColor: "var(--color-background)",
        }}
      >
        <div
          className="container"
          style={{ maxWidth: "1200px", margin: "0 auto" }}
        >
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2
              style={{
                fontSize: "2.5rem",
                color: "var(--color-primary)",
                marginBottom: "1rem",
              }}
            >
              Everything You Need
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "var(--color-secondary)",
                maxWidth: "600px",
                margin: "0 auto",
              }}
            >
              Comprehensive tools and information for successful construction
              projects
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2rem",
            }}
          >
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                style={{ textDecoration: "none" }}
              >
                <div
                  className="card fade-in"
                  style={{
                    backgroundColor: "white",
                    padding: "2rem",
                    borderRadius: "1rem",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.3s ease",
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "1rem",
                      backgroundColor: "var(--color-light)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1.5rem",
                      color: feature.color,
                    }}
                  >
                    {feature.icon}
                  </div>

                  <h3
                    style={{
                      color: "var(--color-primary)",
                      fontSize: "1.5rem",
                      marginBottom: "1rem",
                    }}
                  >
                    {feature.title}
                  </h3>

                  <p
                    style={{
                      color: "var(--color-secondary)",
                      lineHeight: "1.6",
                      marginBottom: "1.5rem",
                      flex: 1,
                    }}
                  >
                    {feature.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: feature.color,
                      fontWeight: "600",
                      fontSize: "1rem",
                    }}
                  >
                    Learn More
                    <ArrowRight size={20} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        style={{
          padding: "4rem 1rem",
          backgroundColor: "white",
        }}
      >
        <div
          className="container"
          style={{ maxWidth: "1200px", margin: "0 auto" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "3rem",
              alignItems: "center",
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: "2.5rem",
                  color: "var(--color-primary)",
                  marginBottom: "1.5rem",
                }}
              >
                Why Choose NyCon?
              </h2>
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "var(--color-secondary)",
                  lineHeight: "1.7",
                  marginBottom: "2rem",
                }}
              >
                We understand the challenges builders face. That's why we've
                created a comprehensive platform that brings together everything
                you need in one place.
              </p>
              <Link to="/consultation">
                <button
                  className="btn-primary"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  Get Expert Advice
                  <ArrowRight size={20} />
                </button>
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gap: "1rem",
              }}
            >
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "start",
                    gap: "1rem",
                    padding: "1rem",
                    backgroundColor: "var(--color-background)",
                    borderRadius: "0.75rem",
                    transition: "transform 0.3s ease",
                  }}
                >
                  <CheckCircle
                    size={24}
                    color="var(--color-highlight)"
                    style={{ flexShrink: 0, marginTop: "0.125rem" }}
                  />
                  <p
                    style={{
                      color: "var(--color-primary)",
                      fontWeight: "500",
                      fontSize: "1rem",
                      margin: 0,
                    }}
                  >
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          background: `linear-gradient(135deg, var(--color-accent) 0%, var(--color-tertiary) 100%)`,
          padding: "4rem 1rem",
          textAlign: "center",
        }}
      >
        <div
          className="container"
          style={{ maxWidth: "800px", margin: "0 auto" }}
        >
          <h2
            style={{
              fontSize: "2.5rem",
              color: "white",
              marginBottom: "1.5rem",
            }}
          >
            Ready to Start Your Project?
          </h2>
          <p
            style={{
              fontSize: "1.2rem",
              color: "white",
              marginBottom: "2rem",
              opacity: "0.95",
              lineHeight: "1.6",
            }}
          >
            Join thousands of builders who trust NyCon for their construction
            material needs
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link to="/materials">
              <button
                style={{
                  backgroundColor: "white",
                  color: "var(--color-primary)",
                  padding: "1rem 2rem",
                  border: "none",
                  borderRadius: "0.5rem",
                  fontWeight: "700",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                }}
              >
                Browse Materials
              </button>
            </Link>
            <Link to="/shops">
              <button
                style={{
                  backgroundColor: "transparent",
                  color: "white",
                  padding: "1rem 2rem",
                  border: "2px solid white",
                  borderRadius: "0.5rem",
                  fontWeight: "700",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Find Suppliers
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
