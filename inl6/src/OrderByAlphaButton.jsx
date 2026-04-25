
function OrderByAlphaButton({ movies, setMovies }) {

    function orderByAlpha() {
        var moviesSorted = [...movies].sort((a, b) => a.title.localeCompare(b.title));
        setMovies(moviesSorted);
    }

    return (
        <button className="btn btn-primary mt-2" onClick={orderByAlpha}>
            Alfabetisk ordning
        </button>
    );
}

export default OrderByAlphaButton