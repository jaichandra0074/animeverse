import { Link } from "react-router-dom";

function Dashboard() {

  return (

    <div className="admin-page">

      <h1>🎛️ Admin Dashboard</h1>

      <div className="stats-grid">

        <Link
          to="/admin/add-anime"
          className="stat-card"
        >
          📺 Add Anime
        </Link>

        <Link
          to="/admin/manage-anime"
          className="stat-card"
        >
          🎬 Manage Anime
        </Link>

        <Link
          to="/admin/add-product"
          className="stat-card"
        >
          🛒 Add Product
        </Link>

        <Link
          to="/admin/manage-products"
          className="stat-card"
        >
          📦 Manage Products
        </Link>

        <Link
          to="/admin/users"
          className="stat-card"
        >
          👥 Manage Users
        </Link>

        <Link
          to="/admin/orders"
          className="stat-card"
        >
          📑 Manage Orders
        </Link>

      </div>

    </div>

  );
}

export default Dashboard;