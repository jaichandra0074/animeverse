import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";

function EditProduct() {

  const { id } = useParams();

  const navigate =
    useNavigate();

  const [product, setProduct] =
    useState({
      name:"",
      price:"",
      anime:"",
      image:"",
      description:""
    });

  useEffect(() => {
    fetchProduct();
  }, []);

  async function fetchProduct() {

    const response =
      await api.get(
        `/products/${id}`
      );

    setProduct(
      response.data
    );

  }

  async function updateProduct(e) {

    e.preventDefault();

    await api.put(
      `/products/${id}`,
      product
    );

    alert(
      "Product Updated"
    );

    navigate(
      "/admin/manage-products"
    );

  }

  return (

    <div className="admin-form">

      <h1>
        Edit Product
      </h1>

      <form
        onSubmit={
          updateProduct
        }
      >

        <input
          type="text"
          placeholder="Name"
          value={product.name}
          onChange={(e)=>
            setProduct({
              ...product,
              name:e.target.value
            })
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={product.price}
          onChange={(e)=>
            setProduct({
              ...product,
              price:e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Anime"
          value={product.anime}
          onChange={(e)=>
            setProduct({
              ...product,
              anime:e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Image URL"
          value={product.image}
          onChange={(e)=>
            setProduct({
              ...product,
              image:e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Description"
          value={product.description}
          onChange={(e)=>
            setProduct({
              ...product,
              description:e.target.value
            })
          }
        />

        <button type="submit">
          Update Product
        </button>

      </form>

    </div>

  );
}

export default EditProduct;