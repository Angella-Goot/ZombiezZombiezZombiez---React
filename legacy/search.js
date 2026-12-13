// GLOBAL VARIABLES

const searchInput = document.querySelector(".search__input")
const searchBtn = document.querySelector(".search__btn")

const params = new URLSearchParams(window.location.search)   //This is what allows a search initiated on index.html to carry over to search.html.
const search = params.get("search")

const resultListElm = document.querySelector(".results")
const loadingSpinner = document.querySelector(".results")

let movies = []

// API ARRAY FETCH - DOWNLOAD THE DATA

async function fetchMovies() {
    showLoading()
    
    const response = await fetch("https://www.omdbapi.com/?i=tt3896198&apikey=1114bf7d&s=zombie")
    const movieData = await response.json()
    movies = movieData.Search

    if (search) {
        searchInput.value = search
        filterMovies(search)
    }
    else {
        displayMovies(movies)
    }
}

fetchMovies()

// RENDER MOVIE - TURN EACH MOVIE OBJECT INTO HTML

function renderMovie(movie) {
    return `<div class="result">
                <img src="${movie.Poster}" alt="Poster" class="poster__img">
                <p class="movie__title">${movie.Title}</p>
                <p class="movie__date">${movie.Year}</p>
            </div>`
}

// LOADING STATE

function showLoading() {
    loadingSpinner.innerHTML = `
        <div class="movies__loading">
            <i class="fa-solid fa-spinner"></i>
        </div>`
}

// DISPLAY ARRAY

function displayMovies(movieArray) {
    setTimeout(() => {
        resultListElm.innerHTML = movieArray
        .map(movie => renderMovie(movie))
        .join('')
    }, 2000)
}

// SEARCH BAR

searchBtn.addEventListener("click", () => {
    const search = searchInput.value

    filterMovies(search)
})

function filterMovies(searchTerm) {
    showLoading()

    const filteredMovies = movies.filter((movie) => {
        return (movie.Title.toLowerCase().includes(searchTerm.toLowerCase())) || (movie.Year.includes(searchTerm))
    })

    displayMovies(filteredMovies)
}

// SORT MOVIES

function sortMovies(event) {
    showLoading()

    if (event.target.value === 'OLD_TO_NEW') {
        movies.sort((a, b) => a.Year - b.Year)
    }
    else if (event.target.value === 'NEW_TO_OLD') {
        movies.sort((a, b) => b.Year - a.Year)
    }
    else if (event.target.value === 'A_TO_Z') {
        movies.sort((a, b) => a.Title.localeCompare(b.Title))
    }
    else if (event.target.value === 'Z_TO_A') {
        movies.sort((a, b) => b.Title.localeCompare(a.Title))
    }
    displayMovies(movies)
}








