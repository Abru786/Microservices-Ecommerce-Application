

import { useEffect, useState } from "react";
import API from "../api/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  console.log("ORDER DATA:", orders);
console.log("FIRST ORDER ITEMS:", orders?.[0]?.items);
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/api/orders/all"); // all orders

      console.log("ORDERS:", res.data); // debug

      setOrders(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load orders");
    }
  };

  return (
    <div className="mt-4">
      <h3>All Orders</h3>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className="card p-3 mb-3 shadow-sm"
          >
            {/* 🔵 ORDER HEADER */}
            <h6>Order ID: {order.id}</h6>
            <p>User ID: {order.userId}</p>
            

            {/* 🔴 ITEMS */}
            <div className="mt-2">
              <h6>Items:</h6>

              {order.items?.map((item, i) => (
                <div
                  key={i}
                  className="border rounded p-2 mb-2 bg-light"
                >
                  <p className="mb-1">
                    <strong>Product:</strong> {item.productName}
                  </p>

                  <p className="mb-1">
                    <strong>Product ID:</strong> {item.productId}
                  </p>

                  <p className="mb-1">
                    <strong>Quantity:</strong> {item.quantity}
                  </p>

                  <p className="mb-0 text-primary">
                    <strong>Price:</strong> ₹{item.price}
                  </p>
                </div>
              ))}
            </div>
             <div className="border-top pt-2 mt-2 text-end">
              <h5 className="text-success">
                Total: ₹{order.totalAmount}
              </h5>
            </div>
          </div>
        ))
      )}
    </div>
  );
}