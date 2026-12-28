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

function renderMovies(query = "") {
  movieList.textContent = "";

  const searchMovie = movies.filter((movie) =>
    movie.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  if (searchMovie.length === 0) {
    movieList.textContent = "Нічого не знайдено";
    return;
  }
  searchMovie.forEach((movie) => {
    const elementList = document.createElement("li");
    if (movie.watched) {
      elementList.classList.add("watched");
    }
    // applyCardStyles(elementList);
    elementList.classList.add("movie-card");
    elementList.addEventListener("click", () => {
      markWatched(elementList, movie);
    });
    elementList.setAttribute("data-id", movie.id);
    elementList.textContent = `${movie.title}, ${movie.year}`;
    movieList.append(elementList);
  });
}

const movieNameInput = document.getElementById("movie-input");
const addMovieButton = document.getElementById("add-button");

addMovieButton.addEventListener("click", () => {
  console.log(document.querySelectorAll("#movie-list li").length);
  if (!(movieNameInput.value.trim() === "")) {
    const nextId = Math.max(0, ...movies.map((movie) => movie.id)) + 1;

    const newMovie = {
      id: nextId,
      title: movieNameInput.value.trim(),
      year: "Рік не вказано",
      watched: false,
    };
    movies.push(newMovie);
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

movieSearchButton.addEventListener("click", () =>
  renderMovies(movieSearchInput.value),
);
movieSearchInput.addEventListener("input", () => {
  renderMovies(movieSearchInput.value);
});

const clearButton = document.getElementById("clear-button");
clearButton.addEventListener("click", () => {
  const clearMovieList = document.querySelector("#movie-list");
  clearMovieList.textContent = "";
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
