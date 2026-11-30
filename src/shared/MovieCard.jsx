import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  return (
    <div>
      <Link to={`/movies/${movie.id}`}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
      </Link>

      <h2>{movie.title}</h2>
    </div>
  );
};

export default MovieCard;
