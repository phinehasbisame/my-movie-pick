import { getGenre } from "../../actions/genre/genre.actions";
import useFetch from "../../hooks/genres/useFetch";

export default function VideoGenre() {
  const { data: genres, isPending: isGenreLoading } = useFetch<string[]>(
    "genre",
    getGenre,
  );

  if (!genres) return null;

  if (isGenreLoading) {
    return <div>Loading...</div>;
  }

  console.log(genres);

  return (
    <div className="text-white min-h-screen">
      <div className="tabs flex flex-wrap gap-3">
        {genres.map((genre) => (
          <span
            key={genre}
            className="bg-gray-800 rounded-full px-4 py-2 text-sm cursor-pointer"
          >
            {genre}
          </span>
        ))}
      </div>
    </div>
  );
}
