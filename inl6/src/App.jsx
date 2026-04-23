import MovieApplication from './MovieApplication.jsx'
import AddMovieForm from './AddMovieForm.jsx'
import Movies from './Movies.jsx'
import Movie from './Movie.jsx'
import OrderByAlphaButton from './OrderByAlphaButton.jsx'
import OrderByGradeButton from './OrderByGradeButton.jsx'
import './App.css';

function App() {

  return (
    <MovieApplication>
      <AddMovieForm />

      <Movies>
      </Movies>

      <OrderByAlphaButton />
      <OrderByGradeButton />
    </MovieApplication>
  );
}

export default App
