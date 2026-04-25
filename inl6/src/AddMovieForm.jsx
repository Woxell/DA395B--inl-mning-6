
function AddMovieForm({ onAddMovie }) {

    const handleSubmit = (event) => {
        event.preventDefault();
        const title = document.getElementById('title-field').value;
        const grade = parseInt(document.getElementById('rating-field').value);
        if (title !== '' && grade > 0) {
            onAddMovie({ title, grade });
            document.getElementById('title-field').value = ''; // Återställ form
            document.getElementById('rating-field').value = '0'; // Återställ form
        } else if (title === '') {
            alert('Fyll i titel för att lägga till en film.');
        } else if (grade === 0) {
            alert('Välj ett betyg för att lägga till en film.');
        } else {
            alert('Fyll i både titel och betyg för att lägga till en film.');
        }
    };

    return (
        <form id="add-movie-form" onSubmit={handleSubmit}>
            <fieldset>
                <legend>Lägg till en film</legend>
                <hr />
                <label htmlFor="title-field">Titel:</label>
                <input type="text" id="title-field" className="form-control" />

                <label htmlFor="rating-field">Betyg:</label>

                <select type="text" id="rating-field" className="form-control">
                    <option value="0">Välj betyg här...</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>

                <input type="submit" className="btn btn-success mt-3" value="Spara film" />

            </fieldset>
        </form>
    );
}

export default AddMovieForm