export function CategoryStats({ movies }) {
  const counts = {};

  (movies || []).forEach((movie) => {
    (movie.genres || []).forEach((genre) => {
      counts[genre] = (counts[genre] || 0) + 1;
    });
  });

  return (
    <div className="quiet">
      <h3>Genre statistics</h3>
      {Object.entries(counts).map(([genre, count]) => (
        <p key={genre}>
          {genre}: {count} shows
        </p>
      ))}
    </div>
  );
}
