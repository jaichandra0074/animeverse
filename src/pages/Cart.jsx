import { Link } from "react-router-dom";

import {
  useSelector,
  useDispatch
} from "react-redux";

import {
  removeFromCart,
  increaseQty,
  decreaseQty
} from "../features/cartSlice";

function Cart() {

  const dispatch = useDispatch();

  const items =
    useSelector(
      state => state.cart.items
    );

  const total =
    items.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

  return (

    <div className="cart-page">

      <h1>Shopping Cart</h1>

      {items.length === 0 ? (

        <h2>Cart is Empty</h2>

      ) : (

        <>
          {items.map(item => (

            <div
              className="cart-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="cart-details">

                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

                <div className="qty-box">

                  <button
                    onClick={() =>
                      dispatch(
                        decreaseQty(item.id)
                      )
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(
                        increaseQty(item.id)
                      )
                    }
                  >
                    +
                  </button>

                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    dispatch(
                      removeFromCart(item.id)
                    )
                  }
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

          <h2>
            Total: ₹{total}
          </h2>

          <br />

          <Link
            to="/checkout"
            className="checkout-btn"
          >
            Proceed To Checkout
          </Link>

        </>
      )}

    </div>

  );
}

export default Cart;