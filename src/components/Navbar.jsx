import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {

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

    <nav>

      <div className="logo">
        AnimeVerse
      </div>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/anime">
          Anime
        </Link>

        <Link to="/merchandise">
          Merchandise
        </Link>

        <Link to="/watchlist">
          Watchlist ({watchlist.length})
        </Link>

        <Link to="/orders">
          Orders
        </Link>

        <Link to="/cart">
          Cart ({cartItems.length})
        </Link>

        {!user && (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}

        {user && (
          <>
            <Link to="/profile">
              Profile
            </Link>

            <Link to="/admin">
              Admin
            </Link>

            <span className="welcome">
              Hi, {user.name}
            </span>

            <Link to="/logout">
              Logout
            </Link>
          </>
        )}

      </div>

    </nav>

  );
}

export default Navbar;