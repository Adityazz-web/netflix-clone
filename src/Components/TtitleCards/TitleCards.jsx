import React, { useEffect, useRef, useState } from 'react';
import "./TitleCards.css";

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const [trailerKey, setTrailerKey] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5ZGMwOGIzMWNmYjNkODM5ZDcxOTY2MzA5NGU5ODg1NCIsIm5iZiI6MTc1OTA4NzQyNy4zMywic3ViIjoiNjhkOThiNDNhNWFkYTQ0YWJiZTFiY2ZmIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.Lk7sIggnDx714TvmrpWRhP2RuUHXiGPU5RJa7hFCvWg',
    },
  };

  // Fetch movie list
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : 'now_playing'
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));

    const handleWheel = (event) => {
      event.preventDefault();
      cardsRef.current.scrollLeft += event.deltaY;
    };
    const currentRef = cardsRef.current;
    currentRef.addEventListener('wheel', handleWheel);
    return () => currentRef.removeEventListener('wheel', handleWheel);
  }, []);

  // Fetch trailer + recommendations
  const handleCardClick = (movie) => {
    setSelectedMovie(movie);
    setTrailerKey(null);
    setRecommendations([]);

    // Fetch trailer
    fetch(
      `https://api.themoviedb.org/3/movie/${movie.id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => {
        const trailer = res.results.find(
          (vid) => vid.type === 'Trailer' && vid.site === 'YouTube'
        );
        if (trailer) {
          setTrailerKey(trailer.key);
        } else {
          alert('Trailer not available for this movie');
        }
      })
      .catch((err) => console.error(err));

    // Fetch recommendations (AI suggestion)
    fetch(
      `https://api.themoviedb.org/3/movie/${movie.id}/recommendations?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setRecommendations(res.results))
      .catch((err) => console.error(err));
  };

  // Close trailer & recommendation section
  const handleClose = () => {
    setTrailerKey(null);
    setSelectedMovie(null);
    setRecommendations([]);
  };

  return (
    <div className="titleCards">
      <h2>{title ? title : 'Popular on Netflix'}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => (
          <div
            className="card"
            key={index}
            onClick={() => handleCardClick(card)}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
              alt={card.name}
            />
            <p>{card.original_title}</p>
          </div>
        ))}
      </div>

      {/* Trailer Section */}
      {trailerKey && selectedMovie && (
        <div className="trailer-section">
          <button className="close-btn" onClick={handleClose}>
            ✖ Close
          </button>
          <h3>
            🎬 {selectedMovie.title || selectedMovie.original_title} - Trailer
          </h3>
          <iframe
            width="800"
            height="450"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
            title="Movie Trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>

          {/* AI Recommendations */}
          {recommendations.length > 0 && (
            <div className="recommend-section">
              <h2>Recommended for You</h2>
              <div className="recommend-list">
                {recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="recommend-card"
                    onClick={() => handleCardClick(rec)}
                  >
                    <img
                      src={`https://image.tmdb.org/t/p/w500${rec.backdrop_path}`}
                      alt={rec.title}
                    />
                    <p>{rec.original_title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TitleCards;
