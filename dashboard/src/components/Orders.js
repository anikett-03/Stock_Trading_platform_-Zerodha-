import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL || "http://localhost:3002"}/allOrders`, { timeout: 2000 })
      .then((res) => {
        if (Array.isArray(res.data)) {
          setAllOrders(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.warn("Could not fetch remote orders, checking local history:", err.message);
        try {
          const localOrders = JSON.parse(localStorage.getItem("localOrders") || "[]");
          setAllOrders(localOrders);
        } catch (e) {
          setAllOrders([]);
        }
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading orders...</p>;
  }

  if (allOrders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven't placed any orders today</p>
          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Orders ({allOrders.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Mode</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {allOrders.map((order, index) => {
              const modeClass = order.mode === "BUY" ? "profit" : "loss";
              return (
                <tr key={index}>
                  <td>{order.name}</td>
                  <td>{order.qty}</td>
                  <td>{(Number(order.price) || 0).toFixed(2)}</td>
                  <td className={modeClass}>{order.mode || "BUY"}</td>
                  <td>
                    <span style={{ color: "#4caf50", fontWeight: "500" }}>
                      COMPLETE
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Orders;
