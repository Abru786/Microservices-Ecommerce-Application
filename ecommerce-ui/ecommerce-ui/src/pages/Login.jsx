import { useState } from "react";
import API from "../api/api";

export default function Login({ setIsLoggedIn, close }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.post("/api/users/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.id);

      setIsLoggedIn(true);
      setMessage(" Login successful");

      setTimeout(() => {
        close();
      }, 1000);

    } catch (err) {
      console.error(err);
      setMessage(" Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Login</h5>
            <button className="btn-close" onClick={close}></button>
          </div>

          <div className="modal-body">

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control mb-2"
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control"
              onChange={handleChange}
            />

            {message && (
              <p className="mt-2 text-center">
                {message}
              </p>
            )}

          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={close}>
              Close
            </button>

            <button
              className="btn btn-primary"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
