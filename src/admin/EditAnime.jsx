import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditAnime() {

  const { id } = useParams();

  const navigate =
    useNavigate();

  const [anime, setAnime] =
    useState({
      title: "",
      genre: "",
      rating: "",
      poster: "",
      trailer: "",
      description: ""
    });

  useEffect(() => {
    fetchAnime();
  }, []);

  async function fetchAnime() {

    try {

      const response =
        await api.get(`/anime/${id}`);

      setAnime(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  async function updateAnime(e) {

    e.preventDefault();

    try {

      await api.put(
        `/anime/${id}`,
        anime
      );

      alert(
        "Anime Updated Successfully"
      );

      navigate(
        "/admin/manage-anime"
      );

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <div className="admin-form">

      <h1>Edit Anime</h1>

      <form onSubmit={updateAnime}>

        <input
          type="text"
          placeholder="Title"
          value={anime.title}
          onChange={(e)=>
            setAnime({
              ...anime,
              title:e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Genre"
          value={anime.genre}
          onChange={(e)=>
            setAnime({
              ...anime,
              genre:e.target.value
            })
          }
        />

        <input
          type="number"
          step="0.1"
          placeholder="Rating"
          value={anime.rating}
          onChange={(e)=>
            setAnime({
              ...anime,
              rating:e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Poster URL"
          value={anime.poster}
          onChange={(e)=>
            setAnime({
              ...anime,
              poster:e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Trailer URL"
          value={anime.trailer}
          onChange={(e)=>
            setAnime({
              ...anime,
              trailer:e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Description"
          value={anime.description}
          onChange={(e)=>
            setAnime({
              ...anime,
              description:e.target.value
            })
          }
        />

        <button type="submit">
          Update Anime
        </button>

      </form>

    </div>

  );
}

export default EditAnime;