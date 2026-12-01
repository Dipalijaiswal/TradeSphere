import React, { useContext } from "react";
import { Link } from "react-router-dom";

import GeneralContext from "./GeneralContext";

const Orders = () => {
  const { orders } = useContext(GeneralContext);

  if (orders.length > 0) {
    return (
      <>
        <h3 className="title">Orders ({orders.length})</h3>
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Side</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Total</th>
                <th>Placed</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.name}</td>
                  <td className={order.mode === "BUY" ? "profit" : "loss"}>
                    {order.mode}
                  </td>
                  <td>{order.qty}</td>
                  <td>₹{order.price.toFixed(2)}</td>
                  <td>₹{(order.qty * order.price).toFixed(2)}</td>
                  <td>{new Date(order.placedAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link to="/dashboard" className="btn">
          Place another order
        </Link>
      </>
    );
  }

  return (
    <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders today</p>
        <Link to="/dashboard" className="btn">
          Get started
        </Link>
      </div>
    </div>
  );
};

export default Orders;
