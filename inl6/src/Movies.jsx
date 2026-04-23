
function Movies({ children }) {
    return (
        <>
            <br />
            <h2>Inlagda filmer</h2>
            <ul id="movies">{children}</ul>
        </>
    )
}

export default Movies