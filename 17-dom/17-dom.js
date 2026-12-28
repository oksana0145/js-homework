const movies = [
  {
    id: 1,
    title: "Гаррі Поттер та філософський камінь",
    year: 2001,
    watched: false,
    description:
      "Хлопчик дізнається, що він чарівник, і починає навчання в Гоґвортсі, де знаходить друзів та відкриває небезпечну таємницю.",
  },
  {
    id: 2,
    title: "Щоденник пам'яті",
    year: 2004,
    watched: false,
    description:
      "Ной та Еллі закохуються попри різницю в соціальному становищі. Розлука й роки випробовують їхні почуття, але доля дарує їм нову зустріч.",
  },
  {
    id: 3,
    title: "Сам у дома",
    year: 1990,
    watched: false,
    description:
      "Родина випадково залишає Кевіна вдома, вирушивши на свята. Коли будинок обирають двоє грабіжників, хлопчик береться захищати його самотужки.",
  },
  {
    id: 4,
    title: "Ідеальне Різдво для собаки",
    year: 2026,
    watched: false,
    description:
      "Несподівана надзвичайна подія розділяє родину Ґосс. Відданий пес Вінстед намагається знову зібрати всіх разом до Різдва.",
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

    const movieDetails = document.createElement("a");
    movieDetails.textContent = "Деталі";
    movieDetails.setAttribute("data-action", "details");
    movieDetails.setAttribute("href", "#");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Видалити";
    deleteButton.setAttribute("data-action", "delete");

    const watchedButton = document.createElement("button");
    watchedButton.textContent = "Переглянуто";
    watchedButton.setAttribute("data-action", "watched");

    if (movie.watched) {
      elementList.classList.add("watched");
    }

    elementList.classList.add("movie-card");
    elementList.setAttribute("data-id", movie.id);
    elementList.textContent = `${movie.title}, ${movie.year}`;
    movieList.append(elementList);
    elementList.append(movieDetails);
    elementList.append(watchedButton);
    elementList.append(deleteButton);
  });
}

movieList.addEventListener("click", (event) => {
  const movieCard = event.target.closest("li");

  if (movieCard === null) return;
  const idDataset = Number(movieCard.dataset.id);

  if (event.target.dataset.action === "details") {
    event.preventDefault();
    const selectedMovie = movies.find((movie) => movie.id === idDataset);
    if (selectedMovie === undefined) return;
    const movieDescription = movieCard.querySelector(".movie-description");
    if (movieDescription !== null) {
      movieDescription.remove();
      return;
    }
    const textDetails = document.createElement("p");
    textDetails.classList.add("movie-description");
    textDetails.textContent = selectedMovie.description ?? "Деталей немає";
    event.target.after(textDetails);
  }

  if (event.target.dataset.action === "delete") {
    console.log(document.querySelectorAll("#movie-list li").length);
    const movieIndex = movies.findIndex((movie) => movie.id === idDataset);
    if (movieIndex < 0) return;
    movies.splice(movieIndex, 1);
    movieCounter();
    renderMovies();
    document.title = `All movies: ${movies.length}`;
    console.log(document.querySelectorAll("#movie-list li").length);
  }

  if (event.target.dataset.action === "watched") {
    const selectedMovie = movies.find((movie) => movie.id === idDataset);
    if (selectedMovie === undefined) return;
    markWatched(movieCard, selectedMovie);
  }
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

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark");
  document.body.classList.toggle("light", !isDark);
}

const themeButton = document.getElementById("theme");
themeButton.addEventListener("click", toggleTheme);

document.addEventListener("keydown", (event) => {
  if (event.code !== "KeyD") return;
  if (event.target.matches("input, textarea")) return;
  if (event.repeat) return;
  toggleTheme();
});

function markWatched(card, movie) {
  card.classList.toggle("watched");
  movie.watched = !movie.watched;
  movieCounter();
  console.log(movie.watched);
}

const addMovieForm = document.getElementById("addMovieForm");

addMovieForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nextId = Math.max(0, ...movies.map((movie) => movie.id)) + 1;

  console.log(document.querySelectorAll("#movie-list li").length);

  const movieName = addMovieForm.elements.movieName.value;
  const movieYear = Number(addMovieForm.elements.movieYear.value);
  const movieGenre = addMovieForm.elements.movieGenre.value;
  const movieWatched = addMovieForm.elements.movieWatched.checked;
  const movieDescription = addMovieForm.elements.movieDescription.value;

  const errorMovieInput = document.getElementById("error-movie-input");
  const errorMovieYear = document.getElementById("error-movie-year");

  let hasError = false;

  errorMovieInput.textContent = "";
  errorMovieYear.textContent = "";

  if (movieName.trim() === "") {
    errorMovieInput.textContent = "Введіть назву фільму";
    hasError = true;
  }

  if (movieYear < 1900 || movieYear > new Date().getFullYear()) {
    errorMovieYear.textContent = "Невірно вказаний рік";
    hasError = true;
  }

  if (hasError) return;

  const newMovie = {
    id: nextId,
    title: movieName,
    year: movieYear,
    genre: movieGenre,
    watched: movieWatched,
    description: movieDescription,
  };
  movies.push(newMovie);
  renderMovies();
  document.title = `All movies: ${movies.length}`;
  movieCounter();
  console.log(document.querySelectorAll("#movie-list li").length);
  addMovieForm.reset();
});
