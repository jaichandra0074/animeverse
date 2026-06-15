import { useState } from "react";
import api from "../services/api";

function AddProduct() {

  const [product, setProduct] =
    useState({
      name: "",
      price: "",
      anime: "",
      image: "",
      description: ""
    });

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      await api.post(
        "/products",
        product
      );

      alert(
        "Product Added Successfully"
      );

      setProduct({
        name: "",
        price: "",
        anime: "",
        image: "",
        description: ""
      });

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Add Product"
      );

    }

  }

  return (

    <div className="admin-form">

      <h1>Add Product</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Product Name"
          value={product.name}
          onChange={(e) =>
            setProduct({
              ...product,
              name: e.target.value
            })
          }
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={product.price}
          onChange={(e) =>
            setProduct({
              ...product,
              price: e.target.value
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Anime Name"
          value={product.anime}
          onChange={(e) =>
            setProduct({
              ...product,
              anime: e.target.value
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Image URL"
          value={product.image}
          onChange={(e) =>
            setProduct({
              ...product,
              image: e.target.value
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={product.description}
          onChange={(e) =>
            setProduct({
              ...product,
              description: e.target.value
            })
          }
          required
        />

        <button type="submit">
          Add Product
        </button>

      </form>

    </div>

  );
}

export default AddProduct;