function recommendMovie(){

    let genre = document.getElementById("genre").value;
    let result = document.getElementById("result");

    let recommendations = {

        action: [
            "Avengers: Endgame",
            "The Dark Knight",
            "Mission Impossible"
        ],

        comedy: [
            "The Hangover",
            "Home Alone",
            "Mr. Bean"
        ],

        romance: [
            "The Notebook",
            "Titanic",
            "La La Land"
        ],

        horror: [
            "The Conjuring",
            "It",
            "A Quiet Place"
        ],

        "sci-fi": [
            "Interstellar",
            "Inception",
            "The Matrix"
        ]

    };


    if(genre === ""){

        result.innerHTML = "Please select a genre.";

    }
    else{

        let movies = recommendations[genre];

        let output = "<h3>Recommended Movies:</h3>";

        movies.forEach(function(movie){

            output += "<p>🎬 " + movie + "</p>";

        });


        result.innerHTML = output;

    }

}