export default function Sidebar({ setPage, isOpen }) {
  const menuItem = (label, key, icon) => (
    <button
      onClick={() => setPage(key)}
      className="btn btn-dark w-100 text-start mb-2"
    >
      <span className="me-2">{icon}</span>
      {isOpen && label}
    </button>
  );

  return (
    <div
      className="bg-dark text-white p-2"
      style={{
        width: isOpen ? "200px" : "80px",
        height: "100vh",
        position: "fixed",
        transition: "0.3s",
      }}
    >
      <h5 className="text-center">{isOpen ? "Menu" : ""}</h5>

      {menuItem("Dashboard", "dashboard", "🏠")}
      {menuItem("Products", "products", "📦")}
      {menuItem("Orders", "orders", "🧾")}
    </div>
  );
}