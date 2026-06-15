import { useEffect, useState } from "react";
import api from "../services/api";

function ManageOrders() {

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

    <div className="admin-page">

      <h1>
        Manage Orders
      </h1>

      {orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (

        orders.map(order => (

          <div
            key={order.id}
            className="order-card"
          >

            <h3>
              Order #{order.id}
            </h3>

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

        ))

      )}

    </div>

  );

}

export default ManageOrders;