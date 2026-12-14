const movies = [
  {
    id: 1,
    title: "Гаррі Поттер та філософський камінь",
    year: 2001,
    watched: false,
  },
  {
    id: 2,
    title: "Щоденник пам'яті",
    year: 2004,
    watched: false,
  },
  {
    id: 3,
    title: "Сам у дома",
    year: 1990,
    watched: false,
  },
  {
    id: 4,
    title: "Ідеальне Різдво для собаки",
    year: 2026,
    watched: false,
  },
];

document.body.classList.add("light");
const titleListName = document.getElementById("title-name");

function movieCounter() {
  const watchedMovie = movies.filter((movie) => movie.watched).length;
  titleListName.textContent = `Переглянуто ${watchedMovie} з ${movies.length}`;
}

movieCounter();

const movieList = document.getElementById("movie-list");

document.title = `All movies: ${movies.length}`;

function renderMovies() {
  movieList.textContent = "";

  movies.forEach((movie) => {

    const elementList = document.createElement("li");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Видалити";
    deleteButton.setAttribute("data-action", "delete");

    const watchedButton = document.createElement("button")
    watchedButton.textContent = "Переглянуто";
    watchedButton.setAttribute("data-action", "watched");

    if (movie.watched) {
      elementList.classList.add("watched");
    }
    // applyCardStyles(elementList);
    elementList.classList.add("movie-card");
    elementList.setAttribute("data-id", movie.id);
    elementList.textContent = `${movie.title}, ${movie.year}`;
    movieList.append(elementList);
    elementList.append(watchedButton)
    elementList.append(deleteButton);
  });
}

movieList.addEventListener( "click", (event) => {

  const movieCard = event.target.closest("li");

  if (movieCard === null) return;
  const idDataset = Number(movieCard.dataset.id)

  if (event.target.dataset.action === "delete") {

    console.log(document.querySelectorAll("#movie-list li").length);
  
    const movieIndex = movies.findIndex( movie => movie.id === idDataset)
    
    if (movieIndex < 0) return;

    movies.splice(movieIndex, 1)
    movieCounter()
    renderMovies();
    document.title = `All movies: ${movies.length}`;
    console.log(document.querySelectorAll("#movie-list li").length);
  }

  if (event.target.dataset.action === "watched") {
  const selectedMovie = movies.find( movie => movie.id === idDataset)
  
  if (selectedMovie === undefined) return;
  markWatched(movieCard, selectedMovie);
  }
})

const movieNameInput = document.getElementById("movie-input");
const addMovieButton = document.getElementById("add-button");

addMovieButton.addEventListener("click", () => {

  console.log(document.querySelectorAll("#movie-list li").length);

  let movieId = 0;
  for (const movie of movies) {
    if (movie.id > movieId) {
      movieId = movie.id;
    }
  }

  if (!(movieNameInput.value.trim() === "")) {
    const newMovie = {
      id: movieId + 1,
      title: movieNameInput.value.trim(),
      year: "Рік не вказано",
      watched: false,
    };
    movies.push(newMovie);
    movieNameInput.value = "";
  }
  renderMovies();
  document.title = `All movies: ${movies.length}`;
  movieCounter();
  console.log(document.querySelectorAll("#movie-list li").length);
});

renderMovies();

const movieSearchInput = document.getElementById("search-input");
const movieSearchButton = document.getElementById("search-button");
const movieSearchList = document.getElementById("search-result");

function searchFilterMovies() {
  const searchMovie = movies.filter((movie) =>
    movie.title.toLowerCase().includes(movieSearchInput.value.toLowerCase()),
  );
  if (searchMovie.length === 0) {
    movieSearchList.textContent = "Нічого не знайдено";
  } else {
    movieSearchList.textContent = "";
    searchMovie.forEach((movie) => {
      const resultSearchMovie = document.createElement("li");
      resultSearchMovie.classList.add("movie-card");
      resultSearchMovie.textContent = `${movie.title}, ${movie.year}`;
      movieSearchList.append(resultSearchMovie);
    });
  }
}

movieSearchButton.addEventListener("click", searchFilterMovies);
movieSearchInput.addEventListener("input", searchFilterMovies);

const clearButton = document.getElementById("clear-button");
clearButton.addEventListener("click", () => {
  const clearMovieList = document.querySelector("#search-result");
  clearMovieList.textContent = "";
  movieSearchInput.value = "";
});

// закоментувала цю частину коду через те, що всі стилі винесла до css фйайлу

// function applyCardStyles(card) {
//   Object.assign(card.style, {
//     backgroundColor: "lightpink",
//     borderRadius: "25px",
//     padding: "10px",
//     margin: "5px",
//     cursor: "pointer",
//   });
// }

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  document.body.classList.toggle("light", !isDark);
}

const themeButton = document.getElementById("theme");
themeButton.addEventListener("click", () => {
  toggleTheme();
});

function markWatched(card, movie) {
  card.classList.toggle("watched");
  movie.watched = !movie.watched;
  movieCounter();
  console.log(movie.watched);
}
