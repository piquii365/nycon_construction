import React, { useState } from "react";
import { Check, X, Zap, Building2, Sparkles } from "lucide-react";

interface PricingTier {
  id: string;
  name: string;
  price: number;
  billingPeriod: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  notIncluded?: string[];
  highlighted?: boolean;
  color: string;
}

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  const pricingTiers: PricingTier[] = [
    {
      id: "free",
      name: "Free",
      price: 0,
      billingPeriod: "month",
      description: "Perfect for homeowners and small DIY projects",
      icon: <Building2 size={32} />,
      color: "var(--color-accent)",
      features: [
        "Access to materials catalog",
        "Basic BOQ calculator",
        "Price comparison from 3 shops",
        "Basic consultation guides",
        "Export to CSV",
      ],
      notIncluded: [
        "Priority support",
        "Advanced analytics",
        "Custom material requests",
        "API access",
      ],
    },
    {
      id: "professional",
      name: "Professional",
      price: billingCycle === "monthly" ? 49 : 39,
      billingPeriod: "month",
      description: "Ideal for contractors and professional builders",
      icon: <Zap size={32} />,
      color: "var(--color-highlight)",
      highlighted: true,
      features: [
        "Everything in Free",
        "Unlimited BOQ projects",
        "Price comparison from all shops",
        "Advanced consultation access",
        "Real-time price updates",
        "Material availability alerts",
        "Priority customer support",
        "Export to PDF & Excel",
        "Project templates",
      ],
      notIncluded: ["API access", "Custom integrations"],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: billingCycle === "monthly" ? 149 : 119,
      billingPeriod: "month",
      description: "For large construction firms and organizations",
      icon: <Sparkles size={32} />,
      color: "var(--color-tertiary)",
      features: [
        "Everything in Professional",
        "Multi-user accounts (up to 20)",
        "Custom material database",
        "API access & integrations",
        "White-label options",
        "Dedicated account manager",
        "Custom training sessions",
        "Advanced analytics & reports",
        "24/7 priority support",
        "Custom shop partnerships",
      ],
    },
  ];

  const discountPercentage = Math.round(
    ((49 - 39) / 49) * 100
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "2rem",
        paddingBottom: "4rem",
        backgroundColor: "var(--color-background)",
      }}
    >
      <div
        className="container"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem" }}
      >
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h1
            style={{
              color: "var(--color-primary)",
              fontSize: "2.5rem",
              marginBottom: "1rem",
              fontWeight: "800",
            }}
          >
            Choose Your Plan
          </h1>
          <p
            style={{
              color: "var(--color-secondary)",
              fontSize: "1.1rem",
              maxWidth: "700px",
              margin: "0 auto 2rem",
              lineHeight: "1.6",
            }}
          >
            Select the perfect plan for your construction needs. Upgrade or
            downgrade at any time.
          </p>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.5rem",
              backgroundColor: "white",
              borderRadius: "0.75rem",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              style={{
                padding: "0.75rem 1.5rem",
                borderRadius: "0.5rem",
                border: "none",
                backgroundColor:
                  billingCycle === "monthly"
                    ? "var(--color-highlight)"
                    : "transparent",
                color:
                  billingCycle === "monthly" ? "white" : "var(--color-primary)",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all var(--transition-normal)",
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              style={{
                padding: "0.75rem 1.5rem",
                borderRadius: "0.5rem",
                border: "none",
                backgroundColor:
                  billingCycle === "annual"
                    ? "var(--color-highlight)"
                    : "transparent",
                color:
                  billingCycle === "annual" ? "white" : "var(--color-primary)",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all var(--transition-normal)",
                position: "relative",
              }}
            >
              Annual
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  backgroundColor: "var(--color-success)",
                  color: "white",
                  fontSize: "0.7rem",
                  padding: "0.125rem 0.375rem",
                  borderRadius: "0.25rem",
                  fontWeight: "700",
                }}
              >
                Save {discountPercentage}%
              </span>
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
            marginBottom: "3rem",
          }}
        >
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              style={{
                backgroundColor: "white",
                borderRadius: "1rem",
                padding: "2rem",
                boxShadow: tier.highlighted
                  ? "0 20px 40px rgba(241, 145, 109, 0.3)"
                  : "var(--shadow-md)",
                border: tier.highlighted
                  ? "3px solid var(--color-highlight)"
                  : "1px solid var(--color-border)",
                position: "relative",
                transform: tier.highlighted ? "scale(1.05)" : "scale(1)",
                transition: "all var(--transition-normal)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {tier.highlighted && (
                <div
                  style={{
                    position: "absolute",
                    top: "-12px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    backgroundColor: "var(--color-highlight)",
                    color: "white",
                    padding: "0.375rem 1.5rem",
                    borderRadius: "1rem",
                    fontSize: "0.875rem",
                    fontWeight: "700",
                    boxShadow: "var(--shadow-lg)",
                  }}
                >
                  Most Popular
                </div>
              )}

              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "1rem",
                  backgroundColor: "var(--color-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.5rem",
                  color: tier.color,
                }}
              >
                {tier.icon}
              </div>

              <h3
                style={{
                  fontSize: "1.75rem",
                  fontWeight: "700",
                  color: "var(--color-primary)",
                  marginBottom: "0.5rem",
                }}
              >
                {tier.name}
              </h3>

              <p
                style={{
                  color: "var(--color-secondary)",
                  fontSize: "0.95rem",
                  marginBottom: "1.5rem",
                  lineHeight: "1.5",
                }}
              >
                {tier.description}
              </p>

              <div style={{ marginBottom: "2rem" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "0.5rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "3rem",
                      fontWeight: "800",
                      color: tier.color,
                    }}
                  >
                    ${tier.price}
                  </span>
                  <span
                    style={{
                      color: "var(--color-muted)",
                      fontSize: "1rem",
                    }}
                  >
                    / {tier.billingPeriod}
                  </span>
                </div>
                {billingCycle === "annual" && tier.price > 0 && (
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--color-success)",
                      marginTop: "0.5rem",
                      fontWeight: "600",
                    }}
                  >
                    Billed ${tier.price * 12} annually
                  </p>
                )}
              </div>

              <button
                className={tier.highlighted ? "btn-primary" : "btn-secondary"}
                style={{
                  width: "100%",
                  marginBottom: "2rem",
                  padding: "1rem",
                  fontSize: "1rem",
                  fontWeight: "700",
                }}
              >
                {tier.id === "free" ? "Get Started" : "Start Free Trial"}
              </button>

              <div style={{ flex: 1 }}>
                <h4
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: "700",
                    color: "var(--color-primary)",
                    marginBottom: "1rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  What's Included
                </h4>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {tier.features.map((feature, index) => (
                    <li
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "start",
                        gap: "0.75rem",
                        marginBottom: "0.875rem",
                      }}
                    >
                      <Check
                        size={20}
                        color="var(--color-success)"
                        style={{ flexShrink: 0, marginTop: "2px" }}
                      />
                      <span
                        style={{
                          color: "var(--color-primary)",
                          fontSize: "0.95rem",
                          lineHeight: "1.5",
                        }}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                  {tier.notIncluded &&
                    tier.notIncluded.map((feature, index) => (
                      <li
                        key={`not-${index}`}
                        style={{
                          display: "flex",
                          alignItems: "start",
                          gap: "0.75rem",
                          marginBottom: "0.875rem",
                          opacity: 0.5,
                        }}
                      >
                        <X
                          size={20}
                          color="var(--color-muted)"
                          style={{ flexShrink: 0, marginTop: "2px" }}
                        />
                        <span
                          style={{
                            color: "var(--color-muted)",
                            fontSize: "0.95rem",
                            lineHeight: "1.5",
                          }}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "1rem",
            padding: "2.5rem",
            boxShadow: "var(--shadow-md)",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "1.75rem",
              fontWeight: "700",
              color: "var(--color-primary)",
              marginBottom: "1rem",
            }}
          >
            All Plans Include
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.5rem",
              marginTop: "2rem",
            }}
          >
            {[
              "Free updates forever",
              "Cancel anytime",
              "Secure payment processing",
              "30-day money-back guarantee",
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  justifyContent: "center",
                }}
              >
                <Check size={20} color="var(--color-success)" />
                <span
                  style={{
                    color: "var(--color-secondary)",
                    fontSize: "1rem",
                    fontWeight: "500",
                  }}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
