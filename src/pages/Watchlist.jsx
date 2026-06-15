import { useSelector, useDispatch } from "react-redux";

import {
  removeFromWatchlist
} from "../features/watchlistSlice";

function Watchlist() {

  const dispatch = useDispatch();

  const anime =
    useSelector(
      state => state.watchlist.anime
    );

  return (
    <div className="watchlist-page">

      <h1>My Watchlist</h1>

      {anime.length === 0 ? (

        <h2>No Anime Added Yet</h2>

      ) : (

        anime.map(item => (

          <div
            key={item.id}
            className="watch-card"
          >

            <img
              src={item.poster}
              alt={item.title}
            />

            <div>

              <h2>{item.title}</h2>

              <p>
                Genre: {item.genre}
              </p>

              <p>
                Rating: {item.rating}
              </p>

              <button
                className="remove-btn"
                onClick={() =>
                  dispatch(
                    removeFromWatchlist(item.id)
                  )
                }
              >
                Remove
              </button>

            </div>

          </div>

        ))

      )}

    </div>
  );
}

export default Watchlist;