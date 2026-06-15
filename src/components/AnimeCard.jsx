import { Link } from "react-router-dom";

function AnimeCard({ anime }) {

  return (

    <div className="card">

      <img
        src={anime.poster}
        alt={anime.title}
      />

      <h3>{anime.title}</h3>

      <p>
        Genre: {anime.genre}
      </p>

      <p>
        Rating: ⭐ {anime.rating}
      </p>

      <Link
        to={`/anime/${anime.id}`}
      >
        View Details
      </Link>

    </div>

  );

}

export default AnimeCard;