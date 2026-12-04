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

const titleListName = document.getElementById("title-name");
titleListName.textContent = `All movies: ${movies.length}`;

const movieList = document.getElementById("movie-list");

// це була початкова версія,  виконати завдання через for of.
//на занятті ми це зробили через forEach, тому вирішила його також тут написати

// for (const movie of movies) {
//     const element = document.createElement("li")
//     element.textContent = `${movie.title}, ${movie.year}`
//     movieList.appendChild(element)
// };

// варіант 2, через метод масиву forEach

document.title = `All movies: ${movies.length}`;

function renderMovies() {
  movieList.textContent = "";

  movies.forEach((movie) => {
    const elementList = document.createElement("li");
    if (movie.watched === true) {
      elementList.classList.add("watched")
    };
    applyCardStyles(elementList);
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
  const newMovie = {
    id: movies.length + 1,
    title: movieNameInput.value,
    year: "Рік не вказано",
    watched: false,
  };
  movies.push(newMovie);
  renderMovies();
  console.log(document.querySelectorAll("#movie-list li").length);
});

renderMovies();

const movieSearchInput = document.getElementById("search-input");
const movieSearchButton = document.getElementById("search-button");
const movieSearchList = document.getElementById("search-result");

movieSearchButton.addEventListener("click", () => {
  const searchMovie = movies.filter((movie) =>
    movie.title.toLowerCase().includes(movieSearchInput.value.toLowerCase()),
  );
  if (searchMovie.length === 0) {
    movieSearchList.textContent = "Нічого не знайдено";
  } else {
    movieSearchList.textContent = "";
    searchMovie.forEach((movie) => {
      const resultSearchMovie = document.createElement("li");
      resultSearchMovie.textContent = `${movie.title}, ${movie.year}`;
      movieSearchList.append(resultSearchMovie);
    });
  }
});

const clearButton = document.getElementById("clear-button");
clearButton.addEventListener("click", () => {
  const searchMovieList = document.querySelector("#search-result");
  searchMovieList.textContent = "";
});

function applyCardStyles(card) {
  Object.assign(card.style, {
    backgroundColor: "lightpink",
    borderRadius: "25px",
    padding: "10px",
    margin: "5px",
    cursor: "pointer",
  });
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

const themeButton = document.getElementById("theme");
themeButton.addEventListener("click", () => {
  toggleTheme();
});

function markWatched(card, movie) {
  card.classList.toggle("watched");
  movie.watched = !movie.watched;
}