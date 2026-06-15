import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ManageProduct() {

  const [products, setProducts] =
    useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {

    const response =
      await api.get("/products");

    setProducts(response.data);

  }

  async function deleteProduct(id) {

    const confirmDelete =
      window.confirm(
        "Delete Product?"
      );

    if (!confirmDelete) return;

    await api.delete(
      `/products/${id}`
    );

    fetchProducts();

  }

  return (

    <div className="admin-page">

      <h1>
        Manage Products
      </h1>

      {products.map(product => (

        <div
          key={product.id}
          className="order-card"
        >

          <h3>
            {product.name}
          </h3>

          <p>
            ₹{product.price}
          </p>

          <div
            style={{
              display:"flex",
              gap:"10px",
              marginTop:"10px"
            }}
          >

            <Link
              to={`/admin/edit-product/${product.id}`}
              className="checkout-btn"
            >
              Edit
            </Link>

            <button
              className="remove-btn"
              onClick={() =>
                deleteProduct(product.id)
              }
            >
              Delete
            </button>

          </div>

        </div>

      ))}

    </div>

  );
}

export default ManageProduct;