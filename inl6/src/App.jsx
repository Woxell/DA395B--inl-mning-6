import { useState } from 'react';
import MovieApplication from './MovieApplication.jsx'
import AddMovieForm from './AddMovieForm.jsx'
import Movies from './Movies.jsx'
import Movie from './Movie.jsx'
import OrderByAlphaButton from './OrderByAlphaButton.jsx'
import OrderByGradeButton from './OrderByGradeButton.jsx'
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  function removeMovie(index) {
    setMovies(movies.filter((_, i) => i !== index));
  }

  return (
    <MovieApplication>
      <AddMovieForm onAddMovie={addMovie} />

      <Movies>
        {movies.map((movie, index) => (
          <Movie key={index} title={movie.title} grade={movie.grade} onDelete={() => removeMovie(index)} />
        ))}
      </Movies>

      <OrderByAlphaButton movies={movies} setMovies={setMovies} />
      <OrderByGradeButton movies={movies} setMovies={setMovies} />
    </MovieApplication>
  );
}

export default App
