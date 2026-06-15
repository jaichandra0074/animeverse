import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Home() {

  const [anime, setAnime] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchAnime();
    fetchProducts();
  }, []);

  async function fetchAnime() {
    try {
      const response = await api.get("/anime");
      setAnime(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchProducts() {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <main>

      <section className="hero">

        <h1>AnimeVerse</h1>

        <p>
          Stream Anime and Shop Official Merchandise
        </p>

        <div className="hero-buttons">

          <Link to="/anime">
            <button>
              ▶ Watch Now
            </button>
          </Link>

          <Link to="/merchandise">
            <button>
              🛒 Shop Merchandise
            </button>
          </Link>

        </div>

        <img
          src="https://wallpapercave.com/wp/wp5128415.jpg"
          alt="Anime Banner"
          className="hero-banner"
        />

      </section>

      <section className="trending">

        <h2>🔥 Trending Anime</h2>

        <div className="anime-grid">

          {anime.slice(0, 4).map(item => (

            <div
              key={item.id}
              className="card"
            >

              <img
                src={item.poster}
                alt={item.title}
              />

              <h3>{item.title}</h3>

              <p>
                Genre: {item.genre}
              </p>

              <p>
                ⭐ {item.rating}
              </p>

              <Link
                to={`/anime/${item.id}`}
              >
                View Details
              </Link>

            </div>

          ))}

        </div>

      </section>

      <section className="merchandise">

        <h2>🛒 Popular Merchandise</h2>

        <div className="product-grid">

          {products.slice(0, 4).map(item => (

            <div
              key={item.id}
              className="product-card"
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div className="product-content">

                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

                <Link
                  to={`/product/${item.id}`}
                  className="product-btn"
                >
                  View Product
                </Link>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}

export default Home;