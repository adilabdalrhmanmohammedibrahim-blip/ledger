
import { useEffect, useState } from "react";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadShows() {
      try {
        setError("");

        const response = await fetch(
          "https://api.tvmaze.com/shows?page=0",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load shows from the API.");
        }

        const data = await response.json();

        const movies = data.slice(0, 100).map((show) => ({
          id: show.id,
          title: show.name || "Untitled",
          year: show.premiered
            ? Number(show.premiered.slice(0, 4))
            : "",
          genres: show.genres || [],
          rating: show.rating?.average || 0,
          image: show.image?.medium || "",
          imageLarge: show.image?.original || "",
          summary: (show.summary || "No description available.")
            .replace(/<[^>]*>/g, "")
            .trim(),
          runtime: show.runtime || "",
          status: show.status || "",
          language: show.language || "",
        }));

        setProducts(movies);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
        }
      }
    }

    loadShows();

    return () => controller.abort();
  }, []);

  return {
    products,
    setProducts,
    error,
    setError,
  };
}
