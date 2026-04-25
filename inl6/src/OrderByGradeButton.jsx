
function OrderByGradeButton({ movies, setMovies }) {

    function orderByGrade() {
        var moviesSorted = [...movies].sort((a, b) => b.grade - a.grade);
        setMovies(moviesSorted);
    }
    return (
        <button className="btn btn-primary mt-2" onClick={orderByGrade}>
            Betygsordning
        </button>
    );
}

export default OrderByGradeButton