
function Movie(props) {
    const deleteIcon = <img src="./src/assets/delete.png" alt="Delete movie" className="delete-movie-icon" onClick={props.onDelete} />;
    const stars = [];
    for (let i = 0; i < props.grade; i++) {
        stars.push(<img key={i} src="./src/assets/star.png" alt="Star" className="star-icon" />);
    }

    return (
        <li data-title={props.title} data-grade={props.grade}>
            {props.title}
            {deleteIcon}
            {stars}
        </li>
    )
}

export default Movie