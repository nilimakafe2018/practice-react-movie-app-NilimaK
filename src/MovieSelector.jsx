import React, { useState } from "react";

function MovieSelector(){
    //movieSelector components. which movie genre that user picks, Indicates if the app is "loading" movie data, string message when user forgets to select a genre, array of movie titles for the selected genre.
    const [selectedGenre, setSelectedGenre] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [movies, setMovies] = useState([]);


    //creating movie data by genre
    const movieCollection = {
        Drama: ["Tracker", "Matlock", "Blue Lights", "The Diplomat"],
        Comedy: ["Good Fortune", "Adulthood", "Friendship", "Hit Man"],
        Action: ["Havog", "Flight Risk", "Rebel Ridge", "Heads of State"]
    };

    //called when the user clicks fetch movies
    const fetchMovies = () =>{
        //showing error message if user does no select any genre
        if (!selectedGenre){
            setError("Please select a genre.");
            return;
        }
        //clearing previous error and movies and start loading
        setIsLoading(true);
        setMovies([]);
        setError("");

        setTimeout(() => {
            //getting movie form selected genre from movieCollection
            const fetched = movieCollection[selectedGenre] || [];
            setMovies(fetched);
            setIsLoading(false);
        }, 1500); 
    };

    return(
        <div className="movie-selector">
            <h1>Movie Finder</h1>

            {/* dropdown to pick genre */}
            <div>
                <label htmlFor="genre">Please choose a genre.</label>
                <select
                    id="genre"
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                >
                    <option value="">Select genre</option>
                    <option value="Drama">Drama</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Action">Action</option>
                </select>

                {/* button to start fetching */}
                <button onClick={fetchMovies}>Fetch Movies</button>

                {/* loading message */}
                {isLoading && <p> Movies are loading... Please wait.</p>}

                {/* error message */}
                {error && <p style={{color: "red"}}>{error}</p>}

                {/* If there are any movies after loading, show the movie */}
                {!isLoading && movies.length > 0 && (
                    <div>
                        <h2>Your Selected Movies:</h2>
                        <ul>
                            {movies.map((movie, i) =>(
                                <li key={i} > {movie}</li>
                            ))}
                        </ul>
                    </div>
                )}

            </div>
            
        </div>

    )
}

export default MovieSelector;
