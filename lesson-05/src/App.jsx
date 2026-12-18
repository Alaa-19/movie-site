import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MovieList from "./components/MovieList.jsx";
import SearchBar from "./components/SearchBar.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";
import { movies} from "./data/movies.js";
import { useState } from "react";


function App() {
  
  const [sortBy, setSortBy] = useState("rating");
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("all");
  const text = query.trim().toLowerCase();
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const topRated = movies.filter(movie => movie.rating >= 8.7);
  // const shownMovies = onlyAvailable
  //   ? movies.filter(movie => movie.available)
  //   : movies;
  let shownMovies = movies;
  if (onlyAvailable) {
    shownMovies = shownMovies.filter(movie => movie.available);
  }
  if (text !== "") {
    shownMovies = shownMovies.filter(movie =>
      movie.title.toLowerCase().includes(text)
    );
  }
if (genre !== "all") {
    shownMovies = shownMovies.filter(movie => movie.genre === genre);
  }
    shownMovies = [...shownMovies].sort(compareMovies);

  function compareMovies(a, b) {
    if (sortBy === "year") {
      return b.year - a.year;
    }
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }
    return b.rating - a.rating;
  }
  
  function toggleAvailable() {
    setOnlyAvailable(!onlyAvailable);
  }

  return (
    <>
      <Header />
      <main className="page container">
        <section className="page__intro">
          <h1>הקטלוג</h1>
          <p>סרטים שכדאי לראות — הישנים הטובים והחדשים.</p>
        </section>

        <MovieList title="הכי מדורגים" movies={topRated} />

        <div className="toolbar">
          <SearchBar query={query} onQueryChange={setQuery} genre={genre}
            onGenreChange={setGenre} onSortChange={setSortBy}/>
          <button
            className={onlyAvailable ? "btn btn--active" : "btn"}
            onClick={toggleAvailable}
          >
            רק זמינים לצפייה
          </button>
        </div>

        <MovieList title="כל הסרטים" movies={shownMovies} />

        <AddMovieForm />
      </main>
      <Footer />
    </>
  );
}

export default App;
