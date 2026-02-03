import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="logo">
          Cloud<span>Architects</span>
        </div>

        {/* Navigation */}
        <nav className="nav-links">
          <NavItem
            label="Home"
            items={["Overview"]}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          />

          <NavItem
            label="Solutions"
            items={[
              "Infrastructure as a Service (IaaS)",
              "DevOps & Automation",
              "Security & Compliance",
            ]}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          />

          <NavItem
            label="Services"
            items={[
              "Cloud Architecture Design",
              "Migration & Modernization",
              "Managed Cloud Operations",
              "Cost Optimization",
            ]}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          />

          <NavItem
            label="Industries"
            items={[
              "FinTech",
              "Healthcare",
              "SaaS & Startups",
              "E-commerce",
              "Enterprises",
            ]}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          />

          <NavItem
            label="Why Us"
            items={[
              "Our Approach",
              "Architecture Principles",
              "Security-First Design",
              "Cloud Expertise",
            ]}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          />

          <NavItem
            label="Resources"
            items={[
              "Architecture Diagrams",
              "DevOps Playbooks",
              "Cloud Cost Guides",
              "Migration Checklists",
            ]}
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
          />

          {/* Contact Us – direct link */}
          <div className="nav-item static-link">
            Contact Us
          </div>
        </nav>

        {/* Right Actions */}
        <div className="nav-actions">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>

      </div>
    </header>
  );
}

/* Dropdown Item Component */
function NavItem({ label, items, openMenu, setOpenMenu }) {
  const isOpen = openMenu === label;

  return (
    <div
      className="nav-item"
      onMouseEnter={() => setOpenMenu(label)}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <span className="nav-label">
        {label}
        <span className="arrow">▾</span>
      </span>

      {isOpen && (
        <div className="dropdown">
          {items.map((item) => (
            <div key={item} className="dropdown-item">
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
