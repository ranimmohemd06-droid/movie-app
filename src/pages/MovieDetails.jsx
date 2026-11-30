import { useEffect, useState } from "react";
import { useParams } from "react-router";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovie() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/movie/${id}`, {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            accept: "application/json",
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP Error: ${res.status}`);
        }

        const data = await res.json();
        setMovie(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [id]);

  if (loading) return <p className="text-center p-8">Loading...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <main className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row gap-6 bg-black text-white p-6 rounded-lg">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full md:w-64 rounded-lg"
        />

        <div>
          <h1 className="text-3xl font-bold text-red-500 mb-4">
            {movie.title}
          </h1>

          <p className="text-gray-300 mb-4">{movie.overview}</p>

         <p className="mb-2">
  Release Date: {movie.release_date}
</p>

<p className="mb-2">
  Rating: ⭐ {movie.vote_average}
</p>
        </div>
      </div>
    </main>
  );
};

export default MovieDetails;
