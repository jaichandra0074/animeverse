import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [payment, setPayment] =
    useState("UPI");

  function handleSubmit(e) {

    e.preventDefault();

    alert(
      "Order Placed Successfully"
    );

    navigate("/orders");

  }

  return (

    <div className="checkout-page">

      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          required
        />

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
          required
        />

        <select
          value={payment}
          onChange={(e) =>
            setPayment(e.target.value)
          }
        >
          <option>UPI</option>
          <option>Credit Card</option>
          <option>Cash On Delivery</option>
        </select>

        <button
          className="checkout-btn"
          type="submit"
        >
          Place Order
        </button>

      </form>

    </div>

  );

}

export default Checkout;