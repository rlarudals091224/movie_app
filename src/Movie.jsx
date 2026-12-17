import './Movie.css'

/**
 * @param {{ year: string, title: string, summary: string, poster: string }} props
 */

function Movie({ title, year, summary, poster}) {
    return (
        <div class="movie_data">
            <img src={poster} alt={title} title={title} />
            <p class="movie_title">{title}</p>
            <p class="movie_year">{year}</p>
            <p class="movie_summary">{summary}</p>
        </div>
    )
}

export default Movie