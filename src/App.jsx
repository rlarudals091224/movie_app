import React from 'react'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const MOVIE_URL = `https://api.themoviedb.org/3/discover/movie?api_key=cf4c25ea379aa87b5aa2af5bb5efa615&language=ko-KR`

class App extends React.Component {
    state = {
      isLoading: true,
      movies: [],
    }

    getMovies = async () => {
        const {
            data: {results: movies},
        } = await axios.get(MOVIE_URL)
        //console.log(movies.data.results)//
        this.setState({ movies, isLoading: false})
    }
    componentDidMount() {
        this.getMovies()
    }

    render() {
      const { isLoading } = this.state
      return <div>{isLoading ? 'Loading...' : 'We are ready'}</div>
    }
}

export default App
