const playButton = document.getElementById("playBtn");

playButton.addEventListener("click", function () {

    alert("Playing Stranger Things...");

});


const searchButton = document.getElementById("searchBtn");

searchButton.addEventListener("click", function () {

    alert("Search feature coming soon!");

});


const profileButton = document.getElementById("profileBtn");

profileButton.addEventListener("click", function () {

    alert("Profile clicked!");

});


const movieCards = document.querySelectorAll(".movie-card");

movieCards.forEach(function(card) {

    card.addEventListener("click", function() {

        alert("Movie selected!");

    });

});