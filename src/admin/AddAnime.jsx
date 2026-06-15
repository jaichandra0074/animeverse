import { useState } from "react";
import api from "../services/api";

function AddAnime() {

  const [anime, setAnime] = useState({
    title: "",
    genre: "",
    rating: "",
    poster: "",
    description: "",
    trailer: ""
  });

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      await api.post(
        "/anime",
        anime
      );

      alert(
        "Anime Added Successfully"
      );

      setAnime({
        title: "",
        genre: "",
        rating: "",
        poster: "",
        description: "",
        trailer: ""
      });

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Add Anime"
      );

    }

  }

  return (

    <div className="admin-form">

      <h1>Add Anime</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Title"
          value={anime.title}
          onChange={(e) =>
            setAnime({
              ...anime,
              title: e.target.value
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Genre"
          value={anime.genre}
          onChange={(e) =>
            setAnime({
              ...anime,
              genre: e.target.value
            })
          }
          required
        />

        <input
          type="number"
          step="0.1"
          placeholder="Rating"
          value={anime.rating}
          onChange={(e) =>
            setAnime({
              ...anime,
              rating: e.target.value
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Poster URL"
          value={anime.poster}
          onChange={(e) =>
            setAnime({
              ...anime,
              poster: e.target.value
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Trailer URL"
          value={anime.trailer}
          onChange={(e) =>
            setAnime({
              ...anime,
              trailer: e.target.value
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={anime.description}
          onChange={(e) =>
            setAnime({
              ...anime,
              description: e.target.value
            })
          }
          required
        />

        <button type="submit">
          Add Anime
        </button>

      </form>

    </div>

  );
}

export default AddAnime;