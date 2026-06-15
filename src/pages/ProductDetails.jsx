import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { useDispatch } from "react-redux";

import api from "../services/api";

import { addToCart } from "../features/cartSlice";

function ProductDetails() {

  const { id } = useParams();

  const dispatch = useDispatch();

  const [product, setProduct] =
    useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  async function fetchProduct() {

    try {

      const response =
        await api.get(`/products/${id}`);

      setProduct(response.data);

    } catch (error) {

      console.log(error);

    }
  }

  if (!product) {

    return <h2>Loading...</h2>;

  }

  return (
    <div className="details-page">

      <img
        src={product.image}
        alt={product.name}
        className="details-image"
      />

      <div className="details-content">

        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <h3>
          Anime: {product.anime}
        </h3>

        <h2>
          ₹{product.price}
        </h2>

        <button
          className="cart-btn"
          onClick={() => {

            dispatch(
              addToCart(product)
            );

            alert("Added To Cart");

          }}
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductDetails;