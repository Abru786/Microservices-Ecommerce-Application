import { useEffect, useState } from "react";
import API from "../api/api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);



  const buyProduct = async (p) => {
    const userId = localStorage.getItem("userId");
if (!userId) {
  alert("Please login first");
  return;
}

    const qty = prompt("Enter quantity:");

    if (!qty || isNaN(qty) || qty <= 0) {
      alert("Invalid quantity");
      return;
    }

    const orderData = {
      userId: Number(userId),
      items: [
        {
          productId: p.id,
          quantity: Number(qty),
        },
      ],
    };
try {
  console.log("Sending Order:", orderData); // 🔍 check payload

  const res = await API.post("/api/orders", orderData);

  console.log("Response:", res.data); // 🔍 check response
console.log("UserId:", localStorage.getItem("userId"));
  alert("Order Placed Successfully");
} catch (err) {
  console.log("ERROR:", err.response?.data || err.message);

  alert(err.response?.data?.message || "Order Failed");
}
  }

  const loadProducts = () => {
    API.get("/api/products/all")
      .then((res) => setProducts(res.data))
      .catch(() => alert("Error loading products"));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async () => {
    try {
      await API.post("/api/products/add", { name, price });

      alert("Product Added");
      resetForm();
      loadProducts();
    } catch {
      alert("Add Failed");
    }
  };

  const updateProduct = async () => {
    try {
      await API.put(`/api/products/${editId}`, { name, price });

      alert("Updated");
      resetForm();
      loadProducts();
    } catch {
      alert("Update Failed");
    }
  };


const deleteProduct = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this product?");

  if (!confirmDelete) return;

  try {
    await API.delete(`/api/products/${id}`);
    alert("Product Deleted");
    loadProducts();
  } catch {
    alert("Delete Failed");
  }
};

  const editProduct = (p) => {
    setShowForm(true);
    setEditId(p.id);
    setName(p.name);
    setPrice(p.price);
  };

  
  const resetForm = () => {
    setName("");
    setPrice("");
    setEditId(null);
    setShowForm(false);
  };

  return (
    <div>
      <h3>Products</h3>

      
      <button
        className="btn btn-success mb-3"
        onClick={() => {
          setShowForm(!showForm);
          setEditId(null);
          setName("");
          setPrice("");
        }}
      >
        + Add Product
      </button>

      {showForm && (
        <div className="card p-3 mb-3" style={{ width: "300px" }}>
          <h5>{editId ? "Edit Product" : "Add Product"}</h5>

          <input
            className="form-control mb-2"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="form-control mb-2"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          {!editId ? (
            <button className="btn btn-primary" onClick={addProduct}>
              Save
            </button>
          ) : (
            <button className="btn btn-warning" onClick={updateProduct}>
              Update
            </button>
          )}

          <button
            className="btn btn-secondary mt-2"
            onClick={resetForm}
          >
            Cancel
          </button>
        </div>
      )}

      
      {products.length === 0 ? (
        <p>No products yet. Add one above 👆</p>
      ) : (
        <div className="row">
          {products.map((p) => (


<div className="col-md-3" key={p.id}>
  <div className="card shadow-sm border-0 mb-3 h-100">
    
    <div className="card-body bg-light rounded">

      <h6 className="fw-bold text-dark mb-1">
        {p.name}
      </h6>

      <p className="text-success fw-semibold mb-3">
        ₹ {p.price}
      </p>




      <div className="d-flex justify-content-between">
        <button
          className="btn btn-warning btn-sm px-2 py-0"
          onClick={() => editProduct(p)}
        >
          Update
        </button>

        <button
          className="btn btn-danger btn-sm px-2 py-0"
          onClick={() => deleteProduct(p.id)}
        >
          DELETE
        </button>


  <button
    className="btn btn-success btn-sm px-2 py-0"
    onClick={() => buyProduct(p)}
  >
    Buy
  </button>
      </div>

    </div>
  </div>
</div>
          ))}
        </div>
      )}
    </div>
  );
}