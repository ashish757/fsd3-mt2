const navigationItems = [
  { label: "Dashboard", href: "/" },
  { label: "Manage Events", href: "/events" },
  { label: "Registrations", href: "/registrations" },
];

const navbarStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "24px",
  padding: "18px max(20px, calc((100% - 1120px) / 2))",
  background: "#ffffff",
  borderBottom: "1px solid #e2e8f0",
};

const linkStyle = {
  color: "#475569",
  fontSize: "0.95rem",
  fontWeight: 600,
  padding: "8px 10px",
};

function Navbar() {
  const currentPath = window.location.pathname;

  return (
    <header style={navbarStyle}>
      <a
        href="/"
        style={{
          color: "#3730a3",
          fontFamily: "Manrope, sans-serif",
          fontSize: "1.1rem",
          fontWeight: 800,
        }}
      >
        CampusConnect
      </a>
      <nav aria-label="Main navigation" style={{ display: "flex", flexWrap: "wrap" }}>
        {navigationItems.map((item) => (
          <a
            href={item.href}
            key={item.href}
            aria-current={currentPath === item.href ? "page" : undefined}
            style={{
              ...linkStyle,
              color: currentPath === item.href ? "#4f46e5" : linkStyle.color,
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
