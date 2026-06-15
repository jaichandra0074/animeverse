import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ManageAnime() {

  const [anime, setAnime] =
    useState([]);

  useEffect(() => {
    fetchAnime();
  }, []);

  async function fetchAnime() {

    const response =
      await api.get("/anime");

    setAnime(response.data);

  }

  async function deleteAnime(id) {

    const confirmDelete =
      window.confirm(
        "Delete this anime?"
      );

    if (!confirmDelete) return;

    await api.delete(
      `/anime/${id}`
    );

    fetchAnime();

  }

  return (

    <div className="admin-page">

      <h1>
        Manage Anime
      </h1>

      {anime.map(item => (

        <div
          key={item.id}
          className="order-card"
        >

          <h3>
            {item.title}
          </h3>

          <p>
            {item.genre}
          </p>

          <div
            style={{
              display:"flex",
              gap:"10px",
              marginTop:"10px"
            }}
          >

            <Link
              to={`/admin/edit-anime/${item.id}`}
              className="checkout-btn"
            >
              Edit
            </Link>

            <button
              className="remove-btn"
              onClick={() =>
                deleteAnime(item.id)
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

export default ManageAnime;