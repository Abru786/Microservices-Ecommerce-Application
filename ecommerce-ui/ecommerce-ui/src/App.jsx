import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Register from "./pages/Register";
import "./App.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
      setPage("dashboard");
    }
  }, []);

  return (
    <>
     
      <Navbar
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        setShowLogin={() => {
          setShowLogin(true);
          setShowRegister(false);
        }}
        setShowRegister={() => {
          setShowRegister(true);
          setShowLogin(false);
        }}
        toggleSidebar={() => setIsSidebarOpen(prev => !prev)}
      />

  
      {!isLoggedIn ? (
        <>
          
          <div
            className={`d-flex flex-column justify-content-center align-items-center text-center ${
              showLogin || showRegister ? "blur" : ""
            }`}
            style={{ height: "90vh", backgroundColor: "#f8f9fa" }}
          >
            <h1 className="display-2 fw-bold mb-4">
              E-Commerce Management Services
            </h1>

            <p className="lead text-muted mb-4">
              "Sales go up and down, but service stays forever."
            </p>
          </div>

       
          {(showLogin || showRegister) && (
            <div className="modal-backdrop show"></div>
          )}

          {showLogin && (
            <Login
              setIsLoggedIn={setIsLoggedIn}
              close={() => setShowLogin(false)}
            />
          )}

          {showRegister && (
            <Register close={() => setShowRegister(false)} />
          )}
        </>
      ) : (
   
        <div className="d-flex">
          <Sidebar setPage={setPage} isOpen={isSidebarOpen} />

          <div
            className="p-4"
            style={{
              marginLeft: isSidebarOpen ? "200px" : "60px",
              width: "100%",
              transition: "0.3s",
            }}
          >
            {page === "dashboard" && <Home />}
            {page === "products" && <Products />}
            {page === "orders" && <Orders />}
          </div>
        </div>
      )}
    </>
  );
}