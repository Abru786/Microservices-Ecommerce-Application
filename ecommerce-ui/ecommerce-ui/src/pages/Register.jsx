
import { useState } from "react";
import API from "../api/api";

export default function Register({ close }) {
  const [form, setForm] = useState({
    name: "",        
    email: "",
    password: "",
    role: "USER",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.post("/api/users/register", form);

      console.log(res.data);
      setMessage(" User registered successfully");

      setTimeout(() => {
        close();
      }, 1500);

    } catch (err) {
      console.error(err);
      setMessage(" Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          
          <div className="modal-header">
            <h5 className="modal-title">Register</h5>
            <button className="btn-close" onClick={close}></button>
          </div>

         
          <div className="modal-body">

          
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="form-control mb-2"
              onChange={handleChange}
            />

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
              className="form-control mb-2"
              onChange={handleChange}
            />

            <select
              name="role"
              className="form-control"
              onChange={handleChange}
            >
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>

            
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
              className="btn btn-success"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}