import { useSelector } from "react-redux";

function Profile() {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const cartItems =
    useSelector(
      state => state.cart.items
    );

  const watchlist =
    useSelector(
      state => state.watchlist.anime
    );

  return (

    <div className="profile-page">

      <div className="profile-card">

        <h1>My Profile</h1>

        <br />

        <h2>
          Username:
        </h2>

        <p>
          {user?.name || "Guest"}
        </p>

        <h2>
          Email:
        </h2>

        <p>
          {user?.email || "Not Available"}
        </p>

        <h2>
          Watchlist Count:
        </h2>

        <p>
          {watchlist.length}
        </p>

        <h2>
          Cart Items:
        </h2>

        <p>
          {cartItems.length}
        </p>

        <h2>
          Orders:
        </h2>

        <p>
          2
        </p>

      </div>

    </div>

  );
}

export default Profile;