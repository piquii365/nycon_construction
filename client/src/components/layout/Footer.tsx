import React from "react";
import { Link } from "react-router-dom";
import { HardHat, Mail, Phone, MapPin } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="mt-8 border-t border-[var(--border)]">
      <div className="app-container py-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <HardHat size={26} className="text-[var(--cta)]" />
              <span className="text-lg font-semibold">NyCon</span>
            </div>
            <p className="text-sm muted-text">
              Your trusted partner for building materials, consultation and BOQ
              calculations.
            </p>
          </div>

          <div>
            <h4 className="text-[var(--cta)] font-semibold mb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/materials" className="muted-text">
                  Materials Catalog
                </Link>
              </li>
              <li>
                <Link to="/shops" className="muted-text">
                  Find Shops
                </Link>
              </li>
              <li>
                <Link to="/boq" className="muted-text">
                  BOQ Calculator
                </Link>
              </li>
              <li>
                <Link to="/consultation" className="muted-text">
                  Consultation
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="muted-text">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[var(--cta)] font-semibold mb-2">Contact Us</h4>
            <ul className="space-y-2 text-sm muted-text">
              <li className="flex items-center gap-2">
                <Phone size={14} /> <span>+1 (234) 567-8900</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} /> <span>info@nycon.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} />{" "}
                <span>123 Construction Ave, Building City, BC 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center text-sm muted-text border-t pt-4 border-[var(--border)]">
          © {currentYear} NyCon. All rights reserved. | Built for builders, by
          builders.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
