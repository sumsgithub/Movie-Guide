// Movie data
const movies = [
    { id: 1, title: "Action Hero", genre: "Action", rating: 8.5, description: "An epic action-packed adventure.", image: "images/spiderman.jpg" },
    { id: 2, title: "Romantic Escape", genre: "Romance", rating: 7.8, description: "A heartwarming romantic story.", image: "images/squid game.jpg" },
    { id: 3, title: "Comedy Nights", genre: "Comedy", rating: 8.0, description: "Laugh-out-loud comedy for everyone.", image: "images/star wars.jpg" },
    { id: 4, title: "Drama Queen", genre: "Drama", rating: 8.2, description: "Intense drama and emotions.", image: "images/transformers.jpg" },
    { id: 5, title: "Space Odyssey", genre: "Action", rating: 8.9, description: "A thrilling space adventure.", image: "images/movie5.jpg" }
];

// Render movies on Movies page
function renderMovieList() {
    const grid = document.getElementById("movieGrid");
    if(!grid) return;

    const search = document.getElementById("searchInput").value.toLowerCase();
    const genre = document.getElementById("genreSelect").value;

    grid.innerHTML = "";

    movies.filter(m => 
        (genre === "All" || m.genre === genre) &&
        m.title.toLowerCase().includes(search)
    ).forEach(m => {
        const card = document.createElement("div");
        card.classList.add("movie-card");
        card.innerHTML = `
            <img src="${m.image}" alt="${m.title}">
            <h4>${m.title}</h4>
            <span>⭐ ${m.rating}</span>
        `;
        card.onclick = () => {
            localStorage.setItem("selectedMovie", JSON.stringify(m));
            window.location.href = "details.html";
        };
        grid.appendChild(card);
    });
}

// Render selected movie on Details page
function renderMovieDetails() {
    const detailsEl = document.getElementById("movieDetails");
    if(!detailsEl) return;

    const movie = JSON.parse(localStorage.getItem("selectedMovie"));
    if(!movie) {
        detailsEl.innerHTML = "<p>No movie selected.</p>";
        return;
    }

    detailsEl.innerHTML = `
        <div class="details-card">
            <img src="${movie.image}" alt="${movie.title}">
            <div class="details-info">
                <h2>${movie.title}</h2>
                <p><strong>Genre:</strong> ${movie.genre}</p>
                <p><strong>Rating:</strong> ⭐ ${movie.rating}</p>
                <p>${movie.description}</p>
            </div>
        </div>
    `;
}

// Filter / search events on Movies page
const searchInput = document.getElementById("searchInput");
if(searchInput) searchInput.addEventListener("input", renderMovieList);

const genreSelect = document.getElementById("genreSelect");
if(genreSelect) genreSelect.addEventListener("change", renderMovieList);
