
import { useState } from "react";

const EMPTY = {
  title: "",
  year: "",
  genres: "",
  rating: "",
  image: "",
  summary: "",
};

export function MovieForm({ setMovies, setError }) {
  const [draft, setDraft] = useState(EMPTY);

  function updateField(event) {
    const { name, value } = event.target;

    setDraft((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function addMovie(event) {
    event.preventDefault();

    const newMovie = {
      id: Date.now(),
      title: draft.title.trim(),
      year: draft.year ? Number(draft.year) : "",
      genres: draft.genres
        .split(",")
        .map((genre) => genre.trim())
        .filter(Boolean),
      rating: draft.rating ? Number(draft.rating) : 0,
      image: draft.image.trim(),
      imageLarge: draft.image.trim(),
      summary: draft.summary.trim() || "No description available.",
      runtime: "",
      status: "",
      language: "",
    };

    if (!newMovie.title) {
      setError("Please enter a show title.");
      return;
    }

    setMovies((current) => [
      ...(Array.isArray(current) ? current : []),
      newMovie,
    ]);

    setError("");
    setDraft({ ...EMPTY });
  }

  return (
    <form className="panel" onSubmit={addMovie}>
      <p className="eyebrow">Add</p>
      <h2>New show</h2>

      <label>
        Title
        <input
          name="title"
          value={draft.title}
          onChange={updateField}
          required
        />
      </label>

      <label>
        Year
        <input
          name="year"
          type="number"
          value={draft.year}
          onChange={updateField}
        />
      </label>

      <label>
        Genres
        <input
          name="genres"
          value={draft.genres}
          onChange={updateField}
          placeholder="Drama, Crime"
        />
      </label>

      <label>
        Rating
        <input
          name="rating"
          type="number"
          step="0.1"
          value={draft.rating}
          onChange={updateField}
        />
      </label>

      <label>
        Poster URL
        <input
          name="image"
          value={draft.image}
          onChange={updateField}
        />
      </label>

      <label>
        Description
        <input
          name="summary"
          value={draft.summary}
          onChange={updateField}
        />
      </label>

      <button className="primary" type="submit">
        Add show
      </button>
    </form>
  );
}
