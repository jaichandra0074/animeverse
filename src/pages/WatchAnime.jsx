import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";

function WatchAnime() {

  const { id } = useParams();

  const [anime, setAnime] =
    useState(null);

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

  if (!anime) {

    return (
      <h2>
        Loading...
      </h2>
    );

  }

  return (

    <div className="watch-page">

      <h1>
        {anime.title}
      </h1>

      <iframe
        width="100%"
        height="600"
        src={anime.trailer}
        title={anime.title}
        allowFullScreen
      ></iframe>

      <div className="watch-info">

        <h3>
          Genre: {anime.genre}
        </h3>

        <h3>
          Rating: ⭐ {anime.rating}
        </h3>

        <p>
          {anime.description}
        </p>

      </div>

    </div>

  );
}

export default WatchAnime;