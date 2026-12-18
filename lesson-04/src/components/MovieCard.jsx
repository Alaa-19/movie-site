import "./MovieCard.css";
import { useState } from "react";

function MovieCard({ title, year, genre, rating, poster, available,duration }) {
   
const [liked,seLiked] = useState(false);
const [counter, setCounter] = useState(1);

function handleLike() {
  seLiked(!liked);
  console.log('liked:', liked);
}
  
  
return (
    <article className="movie-card">
      <div className="movie-card__poster">
        <img src={poster} alt={title} />
        {available && <span className="movie-card__badge">זמין לצפייה</span>}
        <button className="movie-card__like" onClick={handleLike}>
          {liked ? "♥" : "♡"}
        </button>
      </div>
      <div className="movie-card__body">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__meta">
          {year} · {duration} דק׳
        </p>
        
        <div className="movie-card__footer">
          <span className="movie-card__genre">{genre}</span>
          <span className="movie-card__rating">★ {rating}</span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
