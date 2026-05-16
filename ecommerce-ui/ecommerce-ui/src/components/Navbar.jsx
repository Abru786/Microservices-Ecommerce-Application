export default function Navbar({
  isLoggedIn,
  setShowLogin,
  setShowRegister,
  setIsLoggedIn,
  toggleSidebar   
}) {
  const logout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
  };

  return (
    <nav className="navbar navbar-dark bg-primary px-3 d-flex justify-content-between">
      
     
      <div className="d-flex align-items-center">
        
        
        {isLoggedIn && (
          <button
            className="btn btn-outline-light me-3"
            onClick={toggleSidebar}
          >
            ☰
          </button>
        )}

        <span className="navbar-brand mb-0">My-Mart E-Shop</span>
      </div>

     
      {!isLoggedIn ? (
        <div>
          <button
            className="btn btn-outline-light me-2"
            onClick={setShowLogin}
          >
            Login
          </button>

          <button
            className="btn btn-outline-warning"
            onClick={setShowRegister}
          >
            Register
          </button>
        </div>
      ) : (
        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      )}
    </nav>
  );
}