import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Merchandise() {

  const [products, setProducts] =
    useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {

    try {

      const response =
        await api.get("/products");

      setProducts(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  return (
    <div className="container">

      <h1 className="page-title">
        Anime Merchandise Store
      </h1>

      <div className="product-grid">

        {products.map(product => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </div>
  );
}

export default Merchandise;