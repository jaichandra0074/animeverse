import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Anime from "../pages/Anime";
import AnimeDetails from "../pages/AnimeDetails";
import Merchandise from "../pages/Merchandise";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Watchlist from "../pages/Watchlist";
import Orders from "../pages/Orders";
import Checkout from "../pages/Checkout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Logout from "../pages/Logout";
import Profile from "../pages/Profile";
import WatchAnime from "../pages/WatchAnime";
import NotFound from "../pages/NotFound";

import Dashboard from "../admin/Dashboard";
import AddAnime from "../admin/AddAnime";
import AddProduct from "../admin/AddProduct";
import ManageOrders from "../admin/ManageOrders";
import ManageUsers from "../admin/ManageUsers";
import ManageAnime from "../admin/ManageAnime";
import EditAnime from "../admin/EditAnime";
import ManageProduct from "../admin/ManageProduct";
import EditProduct from "../admin/EditProduct";



function AppRoutes() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/anime"
        element={<Anime />}
      />

      <Route
        path="/anime/:id"
        element={<AnimeDetails />}
      />

      <Route
        path="/watch/:id"
        element={<WatchAnime />}
      />

      <Route
        path="/merchandise"
        element={<Merchandise />}
      />

      <Route
        path="/product/:id"
        element={<ProductDetails />}
      />

      <Route
        path="/cart"
        element={<Cart />}
      />

      <Route
        path="/watchlist"
        element={<Watchlist />}
      />

      <Route
        path="/orders"
        element={<Orders />}
      />

      <Route
        path="/checkout"
        element={<Checkout />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/logout"
        element={<Logout />}
      />

      <Route
       path="*"
       element={<NotFound />}
      />

      <Route
  path="/admin"
  element={<Dashboard />}
/>

<Route
  path="/profile"
  element={<Profile />}
/>

<Route
  path="/admin/add-anime"
  element={<AddAnime />}
/>

<Route
  path="/admin/add-product"
  element={<AddProduct />}
/>

<Route
  path="/admin/orders"
  element={<ManageOrders />}
/>

<Route
  path="/admin/users"
  element={<ManageUsers />}
/>

<Route
  path="/admin/manage-anime"
  element={<ManageAnime />}
/>

<Route
  path="/admin/edit-anime/:id"
  element={<EditAnime />}
/>

<Route
  path="/admin/manage-products"
  element={<ManageProduct />}
/>

<Route
  path="/admin/edit-product/:id"
  element={<EditProduct />}
/>

    </Routes>

  );
}

export default AppRoutes;