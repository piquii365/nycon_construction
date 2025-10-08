import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

// Types
export interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
  description: string;
  image?: string;
  specifications?: string[];
}

export interface Shop {
  id: string;
  name: string;
  location: string;
  contact: string;
  email?: string;
  rating: number;
  materials: ShopMaterial[];
}

export interface ShopMaterial {
  materialId: string;
  materialName: string;
  price: number;
  availability: "in-stock" | "low-stock" | "out-of-stock";
  lastUpdated: string;
}

export interface BOQItem {
  id: string;
  materialId: string;
  materialName: string;
  quantity: number;
  unit: string;
  estimatedPrice?: number;
}

export interface ConsultationTopic {
  id: string;
  category: string;
  title: string;
  content: string;
  tags: string[];
}

interface AppContextType {
  materials: Material[];
  shops: Shop[];
  boqItems: BOQItem[];
  consultationTopics: ConsultationTopic[];
  addBOQItem: (item: BOQItem) => void;
  removeBOQItem: (id: string) => void;
  updateBOQItem: (id: string, item: Partial<BOQItem>) => void;
  clearBOQ: () => void;
  calculateTotalCost: (shopId?: string) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Sample Data
const sampleMaterials: Material[] = [
  {
    id: "m1",
    name: "Portland Cement",
    category: "Cement & Concrete",
    unit: "50kg bag",
    description:
      "High-quality Portland cement suitable for all construction purposes",
    specifications: [
      "Strength: 42.5N",
      "Setting time: 30-600 minutes",
      "Fineness: 225 m²/kg",
    ],
  },
  {
    id: "m2",
    name: "Steel Reinforcement Bars (12mm)",
    category: "Steel & Metal",
    unit: "per meter",
    description: "High tensile deformed steel bars for concrete reinforcement",
    specifications: ["Grade: 500", "Diameter: 12mm", "Length: 12m standard"],
  },
  {
    id: "m3",
    name: "Red Clay Bricks",
    category: "Bricks & Blocks",
    unit: "per piece",
    description: "Standard red clay bricks for wall construction",
    specifications: ["Size: 230x110x75mm", "Compressive strength: 7.5 N/mm²"],
  },
  {
    id: "m4",
    name: "River Sand",
    category: "Aggregates",
    unit: "per ton",
    description: "Washed river sand for concrete and mortar",
    specifications: ["Grade: Fine", "Moisture content: <5%"],
  },
  {
    id: "m5",
    name: "Crushed Stone (19mm)",
    category: "Aggregates",
    unit: "per ton",
    description: "Crushed stone aggregate for concrete",
    specifications: ["Size: 19mm", "Clean and graded"],
  },
  {
    id: "m6",
    name: "Ceramic Floor Tiles",
    category: "Tiles & Flooring",
    unit: "per m²",
    description: "Glazed ceramic tiles for floor applications",
    specifications: [
      "Size: 600x600mm",
      "Thickness: 10mm",
      "Anti-slip rating: R10",
    ],
  },
  {
    id: "m7",
    name: "Timber (Pine)",
    category: "Wood & Timber",
    unit: "per m³",
    description: "Treated pine timber for construction",
    specifications: ["Grade: Select", "Moisture: 15-19%", "Treatment: H3"],
  },
  {
    id: "m8",
    name: "Roofing Sheets (Corrugated)",
    category: "Roofing",
    unit: "per sheet",
    description: "Galvanized corrugated iron roofing sheets",
    specifications: ["Length: 3m", "Thickness: 0.5mm", "Width: 0.8m"],
  },
  {
    id: "m9",
    name: "PVC Pipes (110mm)",
    category: "Plumbing",
    unit: "per meter",
    description: "PVC drainage pipes",
    specifications: [
      "Diameter: 110mm",
      "Pressure: Class D",
      "Length: 6m standard",
    ],
  },
  {
    id: "m10",
    name: "Emulsion Paint",
    category: "Paint & Finishes",
    unit: "per 20L",
    description: "Washable emulsion paint for interior walls",
    specifications: [
      "Coverage: 12-14 m²/L",
      "Finish: Matt",
      "Drying time: 2-4 hours",
    ],
  },
];

const sampleShops: Shop[] = [
  {
    id: "s1",
    name: "BuildMart Central",
    location: "Downtown, Main Street 123",
    contact: "+1234567890",
    email: "info@buildmart.com",
    rating: 4.5,
    materials: [
      {
        materialId: "m1",
        materialName: "Portland Cement",
        price: 12.5,
        availability: "in-stock",
        lastUpdated: "2025-10-05",
      },
      {
        materialId: "m2",
        materialName: "Steel Reinforcement Bars (12mm)",
        price: 2.3,
        availability: "in-stock",
        lastUpdated: "2025-10-05",
      },
      {
        materialId: "m3",
        materialName: "Red Clay Bricks",
        price: 0.45,
        availability: "in-stock",
        lastUpdated: "2025-10-06",
      },
      {
        materialId: "m4",
        materialName: "River Sand",
        price: 35.0,
        availability: "in-stock",
        lastUpdated: "2025-10-07",
      },
      {
        materialId: "m5",
        materialName: "Crushed Stone (19mm)",
        price: 40.0,
        availability: "in-stock",
        lastUpdated: "2025-10-07",
      },
    ],
  },
  {
    id: "s2",
    name: "Construction Depot",
    location: "Industrial Area, Block 5",
    contact: "+1234567891",
    email: "sales@constructiondepot.com",
    rating: 4.2,
    materials: [
      {
        materialId: "m1",
        materialName: "Portland Cement",
        price: 12.0,
        availability: "in-stock",
        lastUpdated: "2025-10-06",
      },
      {
        materialId: "m6",
        materialName: "Ceramic Floor Tiles",
        price: 18.5,
        availability: "in-stock",
        lastUpdated: "2025-10-05",
      },
      {
        materialId: "m7",
        materialName: "Timber (Pine)",
        price: 450.0,
        availability: "low-stock",
        lastUpdated: "2025-10-04",
      },
      {
        materialId: "m8",
        materialName: "Roofing Sheets (Corrugated)",
        price: 25.0,
        availability: "in-stock",
        lastUpdated: "2025-10-06",
      },
    ],
  },
  {
    id: "s3",
    name: "Pro Builders Supply",
    location: "North District, Avenue 45",
    contact: "+1234567892",
    email: "contact@probuilders.com",
    rating: 4.7,
    materials: [
      {
        materialId: "m2",
        materialName: "Steel Reinforcement Bars (12mm)",
        price: 2.25,
        availability: "in-stock",
        lastUpdated: "2025-10-07",
      },
      {
        materialId: "m3",
        materialName: "Red Clay Bricks",
        price: 0.42,
        availability: "in-stock",
        lastUpdated: "2025-10-08",
      },
      {
        materialId: "m9",
        materialName: "PVC Pipes (110mm)",
        price: 4.5,
        availability: "in-stock",
        lastUpdated: "2025-10-07",
      },
      {
        materialId: "m10",
        materialName: "Emulsion Paint",
        price: 45.0,
        availability: "in-stock",
        lastUpdated: "2025-10-05",
      },
    ],
  },
  {
    id: "s4",
    name: "Elite Materials Hub",
    location: "South End, Commerce Road 78",
    contact: "+1234567893",
    email: "info@elitematerials.com",
    rating: 4.4,
    materials: [
      {
        materialId: "m1",
        materialName: "Portland Cement",
        price: 11.8,
        availability: "in-stock",
        lastUpdated: "2025-10-08",
      },
      {
        materialId: "m4",
        materialName: "River Sand",
        price: 33.0,
        availability: "in-stock",
        lastUpdated: "2025-10-08",
      },
      {
        materialId: "m5",
        materialName: "Crushed Stone (19mm)",
        price: 38.5,
        availability: "in-stock",
        lastUpdated: "2025-10-08",
      },
      {
        materialId: "m6",
        materialName: "Ceramic Floor Tiles",
        price: 17.0,
        availability: "in-stock",
        lastUpdated: "2025-10-07",
      },
      {
        materialId: "m8",
        materialName: "Roofing Sheets (Corrugated)",
        price: 24.0,
        availability: "in-stock",
        lastUpdated: "2025-10-07",
      },
    ],
  },
];

const sampleConsultationTopics: ConsultationTopic[] = [
  {
    id: "c1",
    category: "Foundation",
    title: "Choosing the Right Foundation Type",
    content: `The foundation is the most critical part of any building structure. Here are the main types:\n\n1. **Strip Foundation**: Best for most residential buildings with good soil conditions. Economical and easy to construct.\n\n2. **Raft Foundation**: Used when the soil bearing capacity is low. Distributes load over a larger area.\n\n3. **Pile Foundation**: Essential for multi-story buildings or poor soil conditions. More expensive but very reliable.\n\n**Key Considerations**:\n- Soil investigation is mandatory\n- Depth depends on soil type and building load\n- Ensure proper curing (minimum 7 days)\n- Use correct concrete mix (typically M20 or M25)`,
    tags: ["foundation", "soil", "concrete", "structural"],
  },
  {
    id: "c2",
    category: "Concrete",
    title: "Concrete Mix Ratios Explained",
    content: `Understanding concrete mix ratios is essential for quality construction:\n\n**Common Mix Ratios** (Cement:Sand:Aggregate)\n- M15: 1:2:4 (Light construction, pathways)\n- M20: 1:1.5:3 (Residential buildings)\n- M25: 1:1:2 (Multi-story buildings)\n\n**Water-Cement Ratio**: Generally 0.4 to 0.6. Too much water weakens concrete.\n\n**Tips for Quality Concrete**:\n- Use clean water and materials\n- Mix thoroughly for uniform consistency\n- Pour continuously to avoid cold joints\n- Cure for minimum 7 days, ideally 28 days\n- Protect from direct sunlight and rain`,
    tags: ["concrete", "mixing", "ratio", "construction"],
  },
  {
    id: "c3",
    category: "Brickwork",
    title: "Proper Brick Laying Techniques",
    content: `Quality brickwork ensures structural integrity and appearance:\n\n**Steps for Good Brickwork**:\n1. Soak bricks in water for 2 hours before use\n2. Use proper mortar mix (1:6 cement:sand)\n3. Maintain uniform joint thickness (10-12mm)\n4. Check alignment with string line and level\n5. Cure walls by sprinkling water for 7 days\n\n**Common Patterns**:\n- **English Bond**: Alternating stretcher and header courses (strongest)\n- **Flemish Bond**: Headers and stretchers in same course (aesthetic)\n- **Stretcher Bond**: Only stretchers visible (used with cavity walls)\n\n**Quality Checks**:\n- Walls should be plumb (vertical)\n- Joints should be properly filled\n- No loose or broken bricks`,
    tags: ["brickwork", "masonry", "mortar", "construction"],
  },
  {
    id: "c4",
    category: "Roofing",
    title: "Roof Construction Basics",
    content: `A good roof protects your investment. Key considerations:\n\n**Roof Types**:\n1. **Flat Roof**: Modern, requires good waterproofing\n2. **Pitched Roof**: Traditional, better water drainage\n3. **Hip Roof**: Four sloping sides, very stable\n4. **Gable Roof**: Two sloping sides, economical\n\n**Materials**:\n- Corrugated iron sheets: Durable, affordable\n- Clay tiles: Traditional, long-lasting\n- Concrete tiles: Strong, fireproof\n- Asphalt shingles: Versatile, easy to install\n\n**Important Points**:\n- Minimum slope: 15° for sheet roofing\n- Adequate overhang (300-450mm)\n- Proper ventilation to prevent condensation\n- Quality waterproofing for flat roofs\n- Regular maintenance checks`,
    tags: ["roofing", "waterproofing", "construction", "materials"],
  },
  {
    id: "c5",
    category: "Plumbing",
    title: "Basic Plumbing Guidelines",
    content: `Proper plumbing prevents future headaches:\n\n**Pipe Sizing**:\n- Water supply: 20-25mm for main, 15mm for branches\n- Drainage: 110mm for toilets, 40-50mm for sinks\n- Sewage: Minimum 100mm diameter\n\n**Best Practices**:\n1. Slope drainage pipes at 1:40 or 1:60\n2. Install cleanouts every 10-15m\n3. Use quality PVC pipes (pressure-rated)\n4. Test system before concealing pipes\n5. Insulate pipes in cold areas\n\n**Common Mistakes to Avoid**:\n- Inadequate pipe slope\n- No ventilation pipes\n- Using low-quality joints\n- Improper trap installation\n- Mixing incompatible materials`,
    tags: ["plumbing", "pipes", "drainage", "installation"],
  },
  {
    id: "c6",
    category: "Electrical",
    title: "Electrical Safety in Construction",
    content: `Electrical work requires professional expertise, but here are basics:\n\n**Cable Sizing** (for 230V single phase):\n- Lighting: 1.5mm²\n- Power outlets: 2.5mm²\n- Heavy appliances: 4mm² or larger\n- Main supply: Based on total load\n\n**Safety Requirements**:\n1. Use circuit breakers and RCDs (residual current devices)\n2. Proper earthing is mandatory\n3. Maintain adequate clearance from water pipes\n4. Use conduits for concealed wiring\n5. Label all circuits clearly\n\n**Professional Installation**:\n- Always hire licensed electricians\n- Get electrical certificate of compliance\n- Regular safety inspections\n- Never DIY on main distribution board`,
    tags: ["electrical", "safety", "wiring", "installation"],
  },
  {
    id: "c7",
    category: "Cost Estimation",
    title: "Estimating Construction Costs",
    content: `Accurate cost estimation prevents budget overruns:\n\n**Cost Components**:\n1. **Materials**: 40-50% of total cost\n2. **Labor**: 30-40% of total cost\n3. **Equipment**: 5-10% of total cost\n4. **Overheads**: 5-10% of total cost\n\n**Estimation Methods**:\n- **Square meter rate**: Multiply area by rate (rough estimate)\n- **Bill of Quantities**: Detailed item-by-item costing (accurate)\n\n**Cost Saving Tips**:\n- Buy materials in bulk\n- Compare prices from multiple suppliers\n- Use local materials where possible\n- Plan to avoid waste\n- Schedule work efficiently\n\n**Contingency**: Always add 10-15% for unforeseen expenses`,
    tags: ["cost", "estimation", "budgeting", "planning"],
  },
  {
    id: "c8",
    category: "Finishing",
    title: "Interior Finishing Guide",
    content: `Quality finishes enhance appearance and value:\n\n**Plastering**:\n- Cement plaster: 12mm minimum thickness\n- Gypsum plaster: Smooth finish, quick drying\n- Ensure walls are clean and moist before plastering\n- Cure for 7-10 days\n\n**Painting**:\n1. Prepare surface properly (fill cracks, sand)\n2. Apply primer/sealer first\n3. Two coats of finish paint minimum\n4. Use quality brushes and rollers\n\n**Flooring**:\n- Level floor before tiling\n- Use appropriate adhesive\n- Maintain uniform joint width\n- Seal joints properly\n- Allow adequate curing time\n\n**Quality Checks**:\n- Even finish, no cracks\n- Uniform color and texture\n- Clean and professional appearance`,
    tags: ["finishing", "plastering", "painting", "flooring"],
  },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [materials] = useState<Material[]>(sampleMaterials);
  const [shops] = useState<Shop[]>(sampleShops);
  const [boqItems, setBOQItems] = useState<BOQItem[]>([]);
  const [consultationTopics] = useState<ConsultationTopic[]>(
    sampleConsultationTopics
  );

  const addBOQItem = (item: BOQItem) => {
    setBOQItems((prev) => [...prev, item]);
  };

  const removeBOQItem = (id: string) => {
    setBOQItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateBOQItem = (id: string, updates: Partial<BOQItem>) => {
    setBOQItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const clearBOQ = () => {
    setBOQItems([]);
  };

  const calculateTotalCost = (shopId?: string): number => {
    if (!shopId) {
      // Return estimate based on average prices
      return boqItems.reduce((total, item) => {
        return total + (item.estimatedPrice || 0) * item.quantity;
      }, 0);
    }

    const shop = shops.find((s) => s.id === shopId);
    if (!shop) return 0;

    return boqItems.reduce((total, item) => {
      const shopMaterial = shop.materials.find(
        (m) => m.materialId === item.materialId
      );
      if (shopMaterial) {
        return total + shopMaterial.price * item.quantity;
      }
      return total;
    }, 0);
  };

  const value: AppContextType = {
    materials,
    shops,
    boqItems,
    consultationTopics,
    addBOQItem,
    removeBOQItem,
    updateBOQItem,
    clearBOQ,
    calculateTotalCost,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
