import { useEffect, useState } from "react";
import AnimeCard from "../components/AnimeCard";
import api from "../services/api";

function Anime() {

  const [anime, setAnime] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  useEffect(() => {
    fetchAnime();
  }, []);

  async function fetchAnime() {

    try {

      const response =
        await api.get("/anime");

      setAnime(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  const filteredAnime = anime.filter(item => {

    const matchSearch =
      item.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchGenre =
      genre === "All" ||
      item.genre === genre;

    return (
      matchSearch &&
      matchGenre
    );

  });

  return (

    <div className="anime-page">

      <h1>Anime Collection</h1>

      <div className="search-container">

        <input
          type="text"
          placeholder="Search Anime..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={genre}
          onChange={(e) =>
            setGenre(e.target.value)
          }
        >

          <option value="All">
            All Genres
          </option>

          <option value="Action">
            Action
          </option>

          <option value="Adventure">
            Adventure
          </option>

          <option value="Fantasy">
            Fantasy
          </option>

          <option value="Comedy">
            Comedy
          </option>

        </select>

      </div>

      <div className="anime-grid">

        {filteredAnime.length > 0 ? (

          filteredAnime.map(item => (

            <AnimeCard
              key={item.id}
              anime={item}
            />

          ))

        ) : (

          <h2>No Anime Found</h2>

        )}

      </div>

    </div>

  );
}

export default Anime;