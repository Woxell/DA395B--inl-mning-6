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
  const addMovie = movie => setMovies([...movies, movie]);
  const removeMovie = indexToDelete => setMovies(movies.filter((movie, i) => i !== indexToDelete));

  return (
    <MovieApplication>
      <AddMovieForm onAddMovie={addMovie} />

      <Movies>
        {movies.map((m, i) => (
          <Movie key={i} title={m.title} grade={m.grade} onDelete={() => removeMovie(i)} />
        ))}
      </Movies>

      <OrderByAlphaButton movies={movies} setMovies={setMovies} />
      <OrderByGradeButton movies={movies} setMovies={setMovies} />
    </MovieApplication>
  );
}

export default App
