import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import api from "../services/api";

import {
  addToWatchlist
} from "../features/watchlistSlice";

function AnimeDetails() {

  const { id } = useParams();

  const dispatch = useDispatch();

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

    <div className="details-page">

      <img
        src={anime.poster}
        alt={anime.title}
        className="details-image"
      />

      <div className="details-content">

        <h1>
          {anime.title}
        </h1>

        <p>
          {anime.description}
        </p>

        <h3>
          Genre: {anime.genre}
        </h3>

        <h3>
          Rating: ⭐ {anime.rating}
        </h3>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "15px",
            flexWrap: "wrap"
          }}
        >

          <button
            className="cart-btn"
            onClick={() => {

              dispatch(
                addToWatchlist(anime)
              );

              alert(
                "Added To Watchlist"
              );

            }}
          >
            Add To Watchlist
          </button>

          <Link
            to={`/watch/${anime.id}`}
            className="watch-btn"
          >
            Watch Trailer
          </Link>

        </div>

      </div>

    </div>

  );
}

export default AnimeDetails;