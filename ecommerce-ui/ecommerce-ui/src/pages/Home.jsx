export default function Home() {
  return (
    <div className="container-fluid mt-4 px-4">

      {/* 🔷 Header */}
      <div className="mb-4">
        <h2 className="fw-bold text-dark">Admin Dashboard</h2>
        <p className="text-secondary">
          Microservices-based E-Commerce System Overview
        </p>
      </div>

      {/* 🔷 MAIN CONTENT */}
      <div className="row g-4">

        {/* Backend */}
        <div className="col-md-6">
          <div className="card border-0 shadow-lg h-100 rounded-4">
            <div className="card-body">
              <h5 className="fw-bold text-primary mb-3">
                ⚙️ Backend Architecture
              </h5>

              <ul className="list-group list-group-flush">
                <li className="list-group-item border-0">
                  ✔ Spring Boot Microservices
                </li>
                <li className="list-group-item border-0">
                  ✔ OpenFeign Communication
                </li>
                <li className="list-group-item border-0">
                  ✔ API Gateway Routing
                </li>
                <li className="list-group-item border-0">
                  ✔ JWT Authentication
                </li>
                <li className="list-group-item border-0">
                  ✔ Service Registry (Eureka Server)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Database */}
        <div className="col-md-6">
          <div className="card border-0 shadow-lg h-100 rounded-4">
            <div className="card-body">
              <h5 className="fw-bold text-success mb-3">
                🗄️ Data & Persistence
              </h5>

              <ul className="list-group list-group-flush">
                <li className="list-group-item border-0">
                  ✔ MySQL Database
                </li>
                <li className="list-group-item border-0">
                  ✔ JPA & Hibernate
                </li>
                <li className="list-group-item border-0">
                  ✔ Entity Relationships
                </li>
                <li className="list-group-item border-0">
                  ✔ Optimized Queries
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="col-md-6">
          <div className="card border-0 shadow-lg h-100 rounded-4">
            <div className="card-body">
              <h5 className="fw-bold text-warning mb-3">
                🚀 System Features
              </h5>

              <ul className="list-group list-group-flush">
                <li className="list-group-item border-0">
                  ✔ Product & Order APIs
                </li>
                <li className="list-group-item border-0">
                  ✔ Role-Based Access Control
                </li>
                <li className="list-group-item border-0">
                  ✔ Secure Communication
                </li>
                <li className="list-group-item border-0">
                  ✔ Scalable Architecture
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Frontend */}
        <div className="col-md-6">
          <div className="card border-0 shadow-lg h-100 rounded-4">
            <div className="card-body">
              <h5 className="fw-bold text-info mb-3">
                💻 Frontend
              </h5>

              <ul className="list-group list-group-flush">
                <li className="list-group-item border-0">
                  ✔ React.js UI
                </li>
                <li className="list-group-item border-0">
                  ✔ Reusable Components
                </li>
                <li className="list-group-item border-0">
                  ✔ React Hooks
                </li>
                <li className="list-group-item border-0">
                  ✔ API Integration
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}