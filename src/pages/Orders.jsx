import { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {

  const [orders, setOrders] =
    useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {

    try {

      const response =
        await api.get("/orders");

      setOrders(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <div className="orders-page">

      <h1>My Orders</h1>

      {orders.map(order => (

        <div
          key={order.id}
          className="order-card"
        >

          <h2>
            Order #{order.id}
          </h2>

          <p>
            Customer: {order.name}
          </p>

          <p>
            Payment: {order.payment}
          </p>

          <span
            className={
              order.status === "Delivered"
                ? "status delivered"
                : "status pending"
            }
          >
            {order.status}
          </span>

        </div>

      ))}

    </div>

  );

}

export default Orders;